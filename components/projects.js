(function () {
  function renderProjects(container, projects) {
    const indicatorsHtml = projects
      .map(
        (_, index) =>
          `<li data-target="#myCarousel" data-slide-to="${index}"${
            index === 0 ? ' class="active"' : ""
          }></li>`
      )
      .join("");

    const slidesHtml = projects
      .map((project, index) => {
        const targetAttr = project.target ? ` target="${project.target}"` : "";
        const spacing = project.extraBreak ? "<br /><br />" : "";
        return `
          <div class="carousel-item${index === 0 ? " active" : ""}">
            <div class="col-lg-6 item">
              <div class="card">
                <div class="box-wrap">
                  <div class="icon">
                    <span class="fa fa-pencil-square-o"></span>
                  </div>
                  <h4 class="number">${project.number}</h4>
                  <h4>
                    <a href="${project.url}"${targetAttr}>${project.title}</a>
                  </h4>
                  <p>${project.description}</p>
                  <a href="${project.readMoreUrl}" class="read" target="blank">Read more</a>${spacing}
                  <div class="react-button">
                    <button class="like-button" onclick="likeProject(${project.reactId})">
                      <span class="like-icon">
                        <i class="fa fa-thumbs-up thumb-up"></i>
                      </span>
                      <span class="like-count" id="project-${project.reactId}-likes"></span>
                    </button>
                    <button class="love-button" onclick="loveProject(${project.reactId})">
                      <span class="love-icon">
                        <i class="fa fa-heart heart"></i>
                      </span>
                      <span class="love-count" id="project-${project.reactId}-loves"></span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    container.innerHTML = `
      <section class="w3l-services">
        <div class="blog py-5" id="services">
          <div class="container py-lg-5">
            <h5 class="title-small text-center">Projects</h5>
            <h3 class="title-big text-center mb-4">Projects I have done</h3>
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
                    aria-label="Previous project"
                  >
                    <span class="fa fa-chevron-left" aria-hidden="true"></span>
                  </a>
                  <a
                    class="carousel-control-next"
                    href="#myCarousel"
                    role="button"
                    data-slide="next"
                    aria-label="Next project"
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

    // Initialize Bootstrap carousel if jQuery + Bootstrap are already loaded
    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.carousel) {
      window.jQuery("#myCarousel").carousel();
    }
  }

  function initProjectsSection(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Event delegation for like/love buttons rendered asynchronously
    container.addEventListener("click", function (event) {
      const button = event.target.closest(".like-button, .love-button");
      if (button) {
        button.classList.toggle("liked");
      }
    });

    fetch("data/projects.json")
      .then(function (response) {
        if (!response.ok) {
          throw new Error("Failed to load projects.json");
        }
        return response.json();
      })
      .then(function (data) {
        const projects = Array.isArray(data) ? data : data.items || [];
        renderProjects(container, projects);
      })
      .catch(function (error) {
        console.error("Error loading projects:", error);
      });
  }

  initProjectsSection("projects-section");
})();
