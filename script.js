
document.addEventListener("DOMContentLoaded", function () {

  const welcome = document.getElementById("welcome");
  const main = document.getElementById("main");
  const enterButton = document.getElementById("enterButton");

  const pandaGuide = document.getElementById("pandaGuide");
  const pandaButton = document.getElementById("pandaButton");
  const pandaMenu = document.getElementById("pandaMenu");

  // ENTER WEBSITE
  enterButton.onclick = function () {
    welcome.style.display = "none";
    main.classList.remove("hidden");
    main.style.display = "block";

    // Force all chapters to be visible
    document.querySelectorAll(".hero, .section").forEach(function (section) {
      section.style.display = "block";
      section.style.visibility = "visible";
      section.style.opacity = "1";
      section.style.transform = "none";
    });

    pandaGuide.classList.remove("hidden");
    window.scrollTo(0, 0);
  };

  // PANDA MENU
  pandaButton.onclick = function () {
    pandaMenu.classList.toggle("hidden");
  };

  pandaMenu.querySelectorAll("a").forEach(function (link) {
    link.onclick = function () {
      pandaMenu.classList.add("hidden");
    };
  });

  // MEMORY CARDS
  document.querySelectorAll(".reveal").forEach(function (card) {
    card.onclick = function () {
      const wasOpen = card.classList.contains("open");

      document.querySelectorAll(".reveal").forEach(function (item) {
        item.classList.remove("open");
      });

      if (!wasOpen) card.classList.add("open");
    };
  });

  // FINAL GIFT
  document.getElementById("openGift").onclick = function () {
    document.getElementById("giftMessage").classList.remove("hidden");
    this.style.display = "none";
    document.getElementById("giftMessage").scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  };

  // FEEDBACK SHARING
  document.getElementById("sendFeedback").onclick = async function () {
    const fields = [
      ["How did you feel?", "feeling"],
      ["Favourite part?", "favourite"],
      ["What should we do together in 2027?", "together"],
      ["Anything you want me to understand better?", "understand"]
    ];

    let message = "💌 MY THOUGHTS — OUR LITTLE WORLD ❤️\n\n";

    fields.forEach(function (field) {
      const answer = document.getElementById(field[1]).value.trim();
      message += field[0] + "\n" + (answer || "Not answered") + "\n\n";
    });

    if (fields.every(function (field) {
      return !document.getElementById(field[1]).value.trim();
    })) {
      alert("Please write something first ❤️");
      return;
    }

    if (navigator.share) {
      try {
        await navigator.share({ title: "My thoughts ❤️", text: message });
      } catch (error) {
        if (error.name !== "AbortError") alert("Please try again.");
      }
    } else {
      window.location.href = "https://wa.me/?text=" + encodeURIComponent(message);
    }
  };

});
