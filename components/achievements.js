(function () {
  const ACHIEVEMENTS = [
    {
      iconHtml: '<span><i class="fa fa-graduation-cap"></i></span>',
      title: "Compex Scholarship",
      url: "#",
      target: "",
      description:
        "The Compex Scholarship is awarded by the Indian government to cover the full cost of a four-year BTech degree. This prestigious scholarship offers recipients the opportunity to pursue their education without the financial burden of tuition fees. It is an excellent opportunity for students who have demonstrated academic excellence and financial need to further their education and achieve their career goals.",
    },
    {
      iconHtml: '<span><i class="fa fa-cloud"></i></span>',
      title: "Microsoft Azure Virtual Internship",
      url: "https://drive.google.com/file/d/17dDCN4zpdrSlNCbKI8xgxw6GTOOi94Op/view?usp=share_link",
      target: "_blank",
      description:
        "The Microsoft Azure Virtual Internship offers individuals practical, hands-on experience using Azure cloud computing services. This three-month program is designed to develop skills in cloud computing. Participants work on a project, such as deploying an e-healthcare system, with guidance and support from Azure experts. Upon completing the project and meeting program requirements, participants receive a certificate of achievement. Microsoft also sometimes sends a gift, such as an Azure t-shirt. This internship is a valuable opportunity for individuals to advance their career in cloud computing, gain practical experience, and receive expert guidance and support.",
    },
    {
      iconHtml: '<span><i class="fa fa-btc"></i></span>',
      title: "BlockChain Based Fake Production System",
      url: "https://www.mecs-press.org/ijeme/ijeme-v14-n6/v14n6-2.html",
      target: "_blank",
      description:
        "The Blockchain-Based Fake Product Detection System is an innovative solution designed to combat counterfeit products using blockchain technology. This system leverages the immutability and transparency of blockchain to ensure product authenticity. It involves recording and verifying product details on a decentralized ledger, making it nearly impossible to tamper with the data. Participants in the project gain hands-on experience in blockchain implementation, smart contract development, and integrating blockchain with real-world applications. This initiative not only advances technical skills but also contributes to creating a secure and trustworthy supply chain system.",
    },
    {
      iconHtml: '<span class="fa fa-laptop"></span>',
      title: "OJT[On The Job Training]",
      url: "#",
      target: "",
      description:
        "The one-year On-The-Job Training (OJT) program in Nepal gave me the opportunity to gain knowledge and skills in hardware and software technologies. I learned about various hardware components and how they interact with different software applications, as well as how to troubleshoot issues in computer systems. This experience was invaluable to my professional growth.",
    },
  ];

  function renderAchievementsSection(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const indicatorsHtml = ACHIEVEMENTS.map(
      (_, index) =>
        `<li data-target="#myCarousel" data-slide-to="${index}"${
          index === 0 ? ' class="active"' : ""
        }></li>`
    ).join("");

    const slidesHtml = ACHIEVEMENTS.map((item, index) => {
      const targetAttr = item.target ? ` target="${item.target}"` : "";
      return `
        <div class="carousel-item${index === 0 ? " active" : ""}">
          <div class="col-lg-8 item">
            <div class="card">
              <div class="box-wrap">
                <div class="icon">
                  ${item.iconHtml}
                </div>
                <h4><a href="${item.url}"${targetAttr}>${item.title}</a></h4>
                <p>${item.description}</p>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");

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
  }

  renderAchievementsSection("achievements-section");
})();
