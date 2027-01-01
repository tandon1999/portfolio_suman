(function () {
  function spawnConfetti(container) {
    var colors = ["#74ACDF", "#FFFFFF", "#FACC15", "#38BDF8", "#FDE047"];
    var count = 26;

    for (var i = 0; i < count; i++) {
      var piece = document.createElement("span");
      piece.className = "messi-confetti-piece";
      var angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      var distance = 80 + Math.random() * 110;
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
      '    <div class="messi-pose-wrap">' +
      '      <svg class="messi-pose-svg" viewBox="0 0 140 160" width="120" height="136" aria-hidden="true">' +
      '        <defs>' +
      '          <linearGradient id="argJersey" x1="0" y1="0" x2="1" y2="0">' +
      '            <stop offset="0%" stop-color="#74ACDF"/>' +
      '            <stop offset="33%" stop-color="#FFFFFF"/>' +
      '            <stop offset="66%" stop-color="#74ACDF"/>' +
      '            <stop offset="100%" stop-color="#FFFFFF"/>' +
      "          </linearGradient>" +
      "        </defs>" +
      "        <!-- Halo glow -->" +
      '        <circle cx="70" cy="46" r="24" fill="rgba(250, 204, 21, 0.16)" class="messi-halo"/>' +
      "        <!-- Left arm pointing to the sky -->" +
      '        <g class="messi-arm-left">' +
      '          <path d="M50 74 L30 34 L28 14" stroke="#F1C27D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
      '          <circle cx="28" cy="11" r="3.5" fill="#FACC15"/>' +
      "        </g>" +
      "        <!-- Right arm pointing to the sky -->" +
      '        <g class="messi-arm-right">' +
      '          <path d="M90 74 L110 34 L112 14" stroke="#F1C27D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
      '          <circle cx="112" cy="11" r="3.5" fill="#FACC15"/>' +
      "        </g>" +
      "        <!-- Torso / Argentina #10 jersey -->" +
      '        <path d="M48 68 L92 68 L88 122 L52 122 Z" rx="8" fill="url(#argJersey)" stroke="#1e293b" stroke-width="2"/>' +
      '        <text x="70" y="102" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a" font-family="sans-serif">10</text>' +
      "        <!-- Shorts -->" +
      '        <path d="M52 122 L88 122 L92 146 L73 146 L70 132 L67 146 L48 146 Z" fill="#0f172a"/>' +
      "        <!-- Head looking up -->" +
      '        <circle cx="70" cy="48" r="14" fill="#F1C27D"/>' +
      '        <path d="M56 45 C57 32, 83 32, 84 45 C80 40, 60 40, 56 45 Z" fill="#292524"/>' +
      '        <path d="M58 53 C62 63, 78 63, 82 53" stroke="#292524" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      "      </svg>" +
      "    </div>" +
      '    <div class="messi-celebration-title">LEO MESSI • 10</div>' +
      '    <div class="messi-celebration-sub">Pointing to the Sky</div>' +
      "  </div>" +
      "</div>";

    document.body.appendChild(overlay);
    spawnConfetti(overlay.querySelector(".messi-confetti-layer"));

    var timer = setTimeout(function () {
      overlay.classList.add("is-hiding");
      setTimeout(function () {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }, 300);
    }, 2800);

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
