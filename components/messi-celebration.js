(function () {
  var CELEBRATIONS = [
    {
      title: "WORLD CUP TROPHY HOLD",
      subtitle: "FIFA World Cup 2022 • Lusail",
      description:
        "Holding the FIFA World Cup trophy aloft after leading Argentina to glory.",
      image:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Lionel-Messi-Argentina-2022-FIFA-World-Cup.jpg?width=600",
    },
    {
      title: "WORLD CUP 2022",
      subtitle: "Argentina Champion",
      description: "Lifting Argentina to World Cup glory in Qatar 2022.",
      image:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Lionel-Messi-Argentina-2022-FIFA-World-Cup.jpg?width=600",
    },
    {
      title: "ARGENTINA VS MEXICO",
      subtitle: "Qatar 2022 Celebration",
      description: "Iconic strike and celebration during the 2022 FIFA World Cup.",
      image:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Lionel_Messi_-_ARG_vs_MEX_-_FIFA_World_Cup_2022.jpg?width=600",
    },
    {
      title: "WORLD CUP 2018",
      subtitle: "Goal Celebration vs Nigeria",
      description: "Celebrating a crucial World Cup goal in Russia 2018.",
      image:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Lionel_Messi_in_2018.jpg?width=600",
    },
    {
      title: "QATAR 2022 • #10",
      subtitle: "Pointing to the Sky",
      description: "His signature tribute looking up to the sky.",
      image:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Lionel_Messi_WC2022.jpg?width=600",
    },
    {
      title: "BERNABÉU SHIRT-HOLD",
      subtitle: "El Clásico, 2017",
      description:
        "Holding his No. 10 jersey up to the Santiago Bernabéu crowd after a stoppage-time winner against Real Madrid.",
      image:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Messi_a_la_carrera.jpg?width=600",
    },
    {
      title: "CREST KISS AT BERNABÉU",
      subtitle: "El Clásico Rivalry",
      description:
        "Kissing the Barcelona badge in front of Real Madrid supporters.",
      image:
        "https://commons.wikimedia.org/wiki/Special:FilePath/RMDvsBAR_UCL_SF_1.jpg?width=600",
    },
    {
      title: "2009 UCL FINAL BOOT",
      subtitle: "Rome • Champions League",
      description:
        "Holding his boot aloft after scoring the header in Rome.",
      image:
        "https://commons.wikimedia.org/wiki/Special:FilePath/2015_UEFA_Super_Cup_64_crop.jpg?width=600",
    },
    {
      title: "CAMP NOU OPEN-ARMS",
      subtitle: "vs. Liverpool • Camp Nou",
      description:
        "Standing with arms wide open in front of the Camp Nou home crowd.",
      image:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Messi_v_AS_Roma_2015.jpg?width=600",
    },
    {
      title: "MSN GROUP HUDDLES",
      subtitle: "Messi • Suárez • Neymar",
      description:
        "Celebrating alongside Luis Suárez and Neymar during their peak Barcelona run.",
      image:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Barcelona_fans_-_Champions_league_2015_Berlin.JPG?width=600",
    },
    {
      title: "THE NON-CELEBRATION",
      subtitle: "Pure Focus • vs. Leganés",
      description:
        "Jogging back toward the center circle without celebrating, signaling pure focus.",
      image:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Lionel_Messi_WC2022.jpg?width=600",
    },
  ];

  var shuffledQueue = [];
  var lastIndex = -1;

  function refillQueue() {
    var indices = CELEBRATIONS.map(function (_, i) {
      return i;
    });
    for (var i = indices.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = indices[i];
      indices[i] = indices[j];
      indices[j] = tmp;
    }
    // Avoid repeating the same celebration back-to-back across reshuffles
    if (indices.length > 1 && indices[0] === lastIndex) {
      var swap = indices[0];
      indices[0] = indices[1];
      indices[1] = swap;
    }
    shuffledQueue = indices;
  }

  function nextCelebration() {
    if (!shuffledQueue.length) {
      refillQueue();
    }
    var idx = shuffledQueue.shift();
    lastIndex = idx;
    return CELEBRATIONS[idx];
  }

  function spawnConfetti(container) {
    var colors = ["#74ACDF", "#FFFFFF", "#FACC15", "#38BDF8", "#FDE047"];
    var count = 28;

    for (var i = 0; i < count; i++) {
      var piece = document.createElement("span");
      piece.className = "messi-confetti-piece";
      var angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      var distance = 90 + Math.random() * 120;
      var tx = Math.cos(angle) * distance;
      var ty = Math.sin(angle) * distance - 20;
      var rot = Math.round(Math.random() * 360) + "deg";

      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.setProperty("--tx", tx.toFixed(1) + "px");
      piece.style.setProperty("--ty", ty.toFixed(1) + "px");
      piece.style.setProperty("--rot", rot);
      piece.style.animationDelay = (Math.random() * 0.12).toFixed(2) + "s";

      container.appendChild(piece);
    }
  }

  function showMessiCelebration() {
    var existing = document.getElementById("messi-celebration-overlay");
    if (existing) {
      existing.remove();
    }

    var item = nextCelebration();

    var overlay = document.createElement("div");
    overlay.id = "messi-celebration-overlay";
    overlay.className = "messi-celebration-overlay";
    overlay.setAttribute("role", "status");
    overlay.setAttribute("aria-live", "polite");

    overlay.innerHTML =
      '<div class="messi-celebration-stage">' +
      '  <div class="messi-confetti-layer"></div>' +
      '  <div class="messi-celebration-card">' +
      '    <div class="messi-stars" aria-hidden="true">' +
      '      <span class="fa fa-star"></span>' +
      '      <span class="fa fa-star"></span>' +
      '      <span class="fa fa-star"></span>' +
      "    </div>" +
      '    <div class="messi-photo-frame">' +
      '      <img src="' +
      item.image +
      '" alt="' +
      item.title +
      '" class="messi-real-photo" />' +
      "    </div>" +
      '    <div class="messi-celebration-title">' +
      item.title +
      "</div>" +
      '    <div class="messi-celebration-sub">' +
      item.subtitle +
      "</div>" +
      '    <div class="messi-celebration-desc">' +
      item.description +
      "</div>" +
      '    <div class="messi-celebration-hint">Tap to close</div>' +
      "  </div>" +
      "</div>";

    document.body.appendChild(overlay);
    spawnConfetti(overlay.querySelector(".messi-confetti-layer"));

    var timer = setTimeout(function () {
      overlay.classList.add("is-hiding");
      setTimeout(function () {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }, 300);
    }, 3400);

    overlay.addEventListener("click", function () {
      clearTimeout(timer);
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var badge = document.querySelector(".badge-messi");
    if (!badge) return;

    badge.setAttribute("role", "button");
    badge.setAttribute("tabindex", "0");
    badge.setAttribute("aria-label", "Play Leo Messi celebration");

    badge.addEventListener("click", function (e) {
      e.preventDefault();
      badge.classList.remove("is-celebrating");
      void badge.offsetWidth;
      badge.classList.add("is-celebrating");
      showMessiCelebration();
    });

    badge.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        badge.click();
      }
    });
  });
})();
