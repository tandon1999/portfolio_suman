(function () {
  const PROJECTS = [
    {
      number: "01",
      title: "Fake production Identification System Using Blockchain",
      url: "https://github.com/tandon1999/Fake-Production-Identification-Using-Blockchain",
      target: "",
      description:
        "Blockchain-based system combats counterfeiting by securely storing production data, enabling consumers to easily verify product authenticity and origin.",
      readMoreUrl:
        "https://drive.google.com/file/d/1omsZWREyv74bVYRtK5NklK9XIZNpg_jo/view?usp=sharing",
      reactId: 1,
      extraBreak: false,
    },
    {
      number: "02",
      title: "Secure Chat Appliction Using AES",
      url: "https://github.com/tandon1999/#",
      target: "_blank",
      description:
        "An encrypted messaging app that uses the Advanced Encryption Standard (AES) algorithm for secure communication between users.",
      readMoreUrl:
        "https://drive.google.com/file/d/1Ot4tn-SlyO-K1D8WNsj0DkJCP5c17j7a/view?usp=share_link",
      reactId: 1,
      extraBreak: false,
    },
    {
      number: "03",
      title: "Online Health Care System",
      url: "https://github.com/tandon1999/E-Health-Care-System",
      target: "_blank",
      description:
        "It is a digital platform that connects patients with healthcare providers and offers virtual consultation, medical records management, and appointment scheduling.",
      readMoreUrl:
        "https://drive.google.com/file/d/14fBUmrj-4qVtgcxaEkeyy6_E0fnUohA8/view?usp=share_link",
      reactId: 1,
      extraBreak: false,
    },
    {
      number: "04",
      title: "E- Medicine",
      url: "https://github.com/tandon1999/E-Medicine",
      target: "_blank",
      description:
        "E-Medicine: User-friendly web app with React, ASP.NET Core, MS SQL. Streamlines medicine shopping, secure login, cart, and admin updates for a seamless experience.",
      readMoreUrl:
        "https://github.com/tandon1999/E-Medicine/commit/3db07264da0ad2e0d0593003090435f711806831",
      reactId: 9,
      extraBreak: true,
    },
    {
      number: "05",
      title: "Library Manangement System",
      url: "https://github.com/tandon1999/LIBRARY-MANAGEMENT-SYSTEM",
      target: "_blank",
      description:
        "A computerized system for managing library resources, such as books, journals, and multimedia, including cataloging, circulation, and inventory management.",
      readMoreUrl:
        "https://drive.google.com/file/d/1gkGIt_YrS0R6QJaSpTIftKLbA0ECNhly/view?usp=share_link",
      reactId: 3,
      extraBreak: false,
    },
    {
      number: "06",
      title: "Steganography in Standard MIDI Files",
      url: "https://github.com/tandon1999/Steganography-in-Standard-MIDI-Files-using-delta-time",
      target: "_blank",
      description:
        "Steganography in Standard MIDI Files is a technique of hiding secret data within the notes of MIDI files, allowing for covert communication or data transfer.",
      readMoreUrl:
        "https://drive.google.com/file/d/1Ustn4tgFXgOY5wuvzcqj7rn6_fR-_Sxg/view?usp=share_link",
      reactId: 4,
      extraBreak: false,
    },
    {
      number: "07",
      title: "Water Level Tank Manangement System",
      url: "https://drive.google.com/file/d/1DjwSVexbdcsvR67rvHyvz07wKwB4kngX/view?usp=share_link",
      target: "_blank",
      description:
        "The system is designed to prevent overfilling or underfilling of the tank, which can cause damage to the tank or result in water wastage. It can also prevent the need for manual monitoring and control of the tank, which can be time-consuming and inefficient. The system can be easily installed in both residential and commercial settings.",
      readMoreUrl:
        "https://drive.google.com/file/d/1DjwSVexbdcsvR67rvHyvz07wKwB4kngX/view?usp=share_link",
      reactId: 4,
      extraBreak: false,
    },
    {
      number: "08",
      title: "Telephone Diary",
      url: "https://github.com/tandon1999/Telephone-Diary",
      target: "_blank",
      description:
        "Telephone diary is a book or software that stores contact information for people and organizations, including phone numbers, addresses, and other relevant details.",
      readMoreUrl:
        "https://1000projects.org/phonebook-application-c-project-report.html",
      reactId: 6,
      extraBreak: false,
    },
    {
      number: "09",
      title: "Word Prediction",
      url: "https://github.com/tandon1999/word_prediction-",
      target: "_blank",
      description:
        "Word prediction is a technology that suggests the next words or phrase as a user types or need, based on statistical analysis and natural language processing.",
      readMoreUrl:
        "https://docs.google.com/document/d/1cN3TLiqySe4ae_dlR46zYH1oZUzIgLL5Ix9obmsn5Jc/edit?usp=share_link",
      reactId: 7,
      extraBreak: false,
    },
    {
      number: "10",
      title: "Parallel word search using openMP",
      url: "https://github.com/tandon1999/parallel_word_search_using_openMP",
      target: "_blank",
      description:
        "Parallel word search using openMP is a technique of searching words in multiple files simultaneously to improve the performance and speed of the search process.",
      readMoreUrl:
        "https://drive.google.com/file/d/1c4zBhk_k3Zb7ZBOK51nLIByVfa9MPZ0r/view?usp=share_link",
      reactId: 8,
      extraBreak: false,
    },
    {
      number: "11",
      title: "Smart Irrigation System",
      url: "https://github.com/tandon1999/smart_irrigration_system_",
      target: "_blank",
      description:
        "An automated system that uses sensors to monitor soil moisture levels and weather data to optimize irrigation, saving water and improving crop yields.",
      readMoreUrl:
        "https://github.com/tandon1999/smart_irrigration_system_/blob/master/SMART%20IRRRIGATION%20SYSTEM.pdf",
      reactId: 9,
      extraBreak: true,
    },
  ];

  function renderProjectsSection(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const indicatorsHtml = PROJECTS.map(
      (_, index) =>
        `<li data-target="#myCarousel" data-slide-to="${index}"${
          index === 0 ? ' class="active"' : ""
        }></li>`
    ).join("");

    const slidesHtml = PROJECTS.map((project, index) => {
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
    }).join("");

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
  }

  renderProjectsSection("projects-section");
})();
