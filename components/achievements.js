(function () {
  function renderAchievements(container, achievements) {
    const indicatorsHtml = achievements
      .map(
        (_, index) =>
          `<li data-target="#myCarousel" data-slide-to="${index}"${
            index === 0 ? ' class="active"' : ""
          }></li>`
      )
      .join("");

    const slidesHtml = achievements
      .map((item, index) => {
        const targetAttr = item.target ? ` target="${item.target}"` : "";
        const iconClass = item.iconClass || "fa fa-trophy";
        return `
          <div class="carousel-item${index === 0 ? " active" : ""}">
            <div class="col-lg-8 item">
              <div class="card">
                <div class="box-wrap">
                  <div class="icon">
                    <span><i class="${iconClass}"></i></span>
                  </div>
                  <h4><a href="${item.url || "#"}"${targetAttr}>${item.title}</a></h4>
                  <p>${item.description}</p>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    container.innerHTML = `
      <section class="w3l-services">
        <div class="w3l-achievements py-5" id="services">
          <div class="container py-lg-5">
            <h5 class="title-small text-center">My achievements</h5>
            <h3 class="title-big text-center mb-4">Personal Awards || Papers</h3>
            <div class="row">
              <div class="container-box-middle">
                <div id="myCarousel" class="carousel slide" data-ride="carousel">
                  <ol class="carousel-indicators">
                    ${indicatorsHtml}
                  </ol>
                  <div class="carousel-inner">
                    ${slidesHtml}
                  </div>
                  <a
                    class="carousel-control-prev"
                    href="#myCarousel"
                    role="button"
                    data-slide="prev"
                    aria-label="Previous achievement"
                  >
                    <span class="fa fa-chevron-left" aria-hidden="true"></span>
                  </a>
                  <a
                    class="carousel-control-next"
                    href="#myCarousel"
                    role="button"
                    data-slide="next"
                    aria-label="Next achievement"
                  >
                    <span class="fa fa-chevron-right" aria-hidden="true"></span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    // Initialize Bootstrap carousel and mobile touch swipe
    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.carousel) {
      window.jQuery("#myCarousel").carousel();
    }

    const carousel = container.querySelector("#myCarousel");
    if (carousel) {
      let startX = 0;
      let startY = 0;

      carousel.addEventListener(
        "touchstart",
        function (e) {
          if (e.touches.length !== 1) return;
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
        },
        { passive: true }
      );

      carousel.addEventListener(
        "touchend",
        function (e) {
          if (!e.changedTouches.length) return;
          const dx = e.changedTouches[0].clientX - startX;
          const dy = e.changedTouches[0].clientY - startY;

          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            if (window.jQuery && window.jQuery.fn && window.jQuery.fn.carousel) {
              window.jQuery("#myCarousel").carousel(dx < 0 ? "next" : "prev");
            }
          }
        },
        { passive: true }
      );
    }
  }

  function initAchievementsSection(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    fetch("data/achievements.json")
      .then(function (response) {
        if (!response.ok) {
          throw new Error("Failed to load achievements.json");
        }
        return response.json();
      })
      .then(function (data) {
        const achievements = Array.isArray(data) ? data : data.items || [];
        renderAchievements(container, achievements);
      })
      .catch(function (error) {
        console.error("Error loading achievements:", error);
      });
  }

  initAchievementsSection("achievements-section");
})();
