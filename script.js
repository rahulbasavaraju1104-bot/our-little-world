
// =====================================
// OUR LITTLE WORLD — INTERACTIONS
// =====================================

document.addEventListener("DOMContentLoaded", function () {

  const welcome = document.getElementById("welcome");
  const main = document.getElementById("main");
  const enterButton = document.getElementById("enterButton");

  const pandaGuide = document.getElementById("pandaGuide");
  const pandaButton = document.getElementById("pandaButton");
  const pandaMenu = document.getElementById("pandaMenu");

  const openGiftButton = document.getElementById("openGift");
  const giftMessage = document.getElementById("giftMessage");

  const sendFeedbackButton = document.getElementById("sendFeedback");


  // 1. ENTER OUR LITTLE WORLD

  enterButton.addEventListener("click", function () {
    welcome.classList.add("hidden");
    main.classList.remove("hidden");
    pandaGuide.classList.remove("hidden");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    revealSections();
  });


  // 2. PANDA MENU OPEN AND CLOSE

  pandaButton.addEventListener("click", function () {
    pandaMenu.classList.toggle("hidden");
  });


  // 3. CLOSE PANDA MENU AFTER SELECTING A CHAPTER

  pandaMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      pandaMenu.classList.add("hidden");
    });
  });


  // 4. REVEAL CARDS ONE AT A TIME

  document.querySelectorAll(".reveal").forEach(function (card) {

    card.addEventListener("click", function () {

      const wasOpen = card.classList.contains("open");

      document.querySelectorAll(".reveal").forEach(function (item) {
        item.classList.remove("open");
      });

      if (!wasOpen) {
        card.classList.add("open");
      }

    });

  });


  // 5. WORDS APPEAR AS SHE SCROLLS

  function revealSections() {

    const sections = document.querySelectorAll(
      ".hero, .section"
    );

    if (!("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(function (entries) {

      entries.forEach(function (entry) {

        if (entry.isIntersecting) {
          entry.target.classList.add("section-visible");
          observer.unobserve(entry.target);
        }

      });

    }, {
      threshold: 0.12
    });

    sections.forEach(function (section) {

      section.style.opacity = "0";
      section.style.transform = "translateY(28px)";
      section.style.transition =
        "opacity 1s ease, transform 1s ease";

      observer.observe(section);

    });

  }


  // 6. OPEN THE FINAL GIFT

  openGiftButton.addEventListener("click", function () {

    giftMessage.classList.remove("hidden");

    openGiftButton.style.display = "none";

    giftMessage.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

    createHearts();

  });


  // 7. FLOATING HEARTS FOR THE FINAL SURPRISE

  function createHearts() {

    const symbols = ["♡", "♥", "✦", "💕"];

    for (let i = 0; i < 18; i++) {

      const heart = document.createElement("span");

      heart.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

      heart.style.position = "fixed";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.bottom = "-30px";
      heart.style.color = "#e8b6c6";
      heart.style.fontSize = (18 + Math.random() * 18) + "px";
      heart.style.pointerEvents = "none";
      heart.style.zIndex = "200";
      heart.style.transition =
        "transform 4s ease, opacity 4s ease";

      document.body.appendChild(heart);

      requestAnimationFrame(function () {
        heart.style.transform =
          "translateY(-100vh) rotate(360deg)";
        heart.style.opacity = "0";
      });

      setTimeout(function () {
        heart.remove();
      }, 4200);

    }

  }


  // 8. FEEDBACK — SHARE HER ANSWERS

  sendFeedbackButton.addEventListener("click", async function () {

    const feeling = document.getElementById("feeling").value.trim();
    const favourite = document.getElementById("favourite").value.trim();
    const together = document.getElementById("together").value.trim();
    const understand = document.getElementById("understand").value.trim();

    if (!feeling && !favourite && !together && !understand) {
      alert("Write a little something for me first ❤️");
      return;
    }

    const message =
`💌 HER THOUGHTS — OUR LITTLE WORLD 🐼❤️

How did you feel?
${feeling || "Not answered"}

Favourite part?
${favourite || "Not answered"}

What should we do together in 2027?
${together || "Not answered"}

Anything you want me to understand better?
${understand || "Not answered"}

Happy New Year 2027 ❤️`;

    try {

      if (navigator.share) {

        await navigator.share({
          title: "My thoughts for you ❤️",
          text: message
        });

      } else {

        window.location.href =
          "https://wa.me/?text=" + encodeURIComponent(message);

      }

    } catch (error) {

      if (error.name !== "AbortError") {
        alert("Please try sharing your answers again.");
      }

    }

  });

});
