(function () {
  function normalizePath(path) {
    return typeof path === "string" ? path.replace(/^\/+/, "") : "";
  }

  function applyAssets(assets) {
    if (!assets || typeof assets !== "object") return;

    if (assets.logo) {
      var logoPath = normalizePath(assets.logo);
      var favicon = document.querySelector('link[rel="shortcut icon"]');
      if (favicon) favicon.setAttribute("href", logoPath);

      var navbarLogos = document.querySelectorAll(".navbar-brand img");
      navbarLogos.forEach(function (img) {
        img.setAttribute("src", logoPath);
      });
    }

    if (assets.profilePhoto) {
      var profileImg = document.querySelector(".profile-avatar-img");
      if (profileImg) profileImg.setAttribute("src", normalizePath(assets.profilePhoto));
    }

    if (assets.aboutPhoto) {
      var aboutImg = document.querySelector(".w3l-aboutblock1 img.full-width");
      if (aboutImg) aboutImg.setAttribute("src", normalizePath(assets.aboutPhoto));
    }

    if (assets.flagIcon) {
      var flagImg = document.querySelector(".w3l-aboutblock1 img.flag");
      if (flagImg) flagImg.setAttribute("src", normalizePath(assets.flagIcon));
    }

    if (assets.resume) {
      var resumeLink = document.querySelector(".w3l-resume a[download]");
      if (resumeLink) resumeLink.setAttribute("href", normalizePath(assets.resume));
    }

    if (assets.cv) {
      var cvLink = document.querySelector(".w3l-aboutblock1 .my-social a.btn");
      if (cvLink) cvLink.setAttribute("href", normalizePath(assets.cv));
    }

    if (assets.messiPhoto) {
      var messiImg = document.querySelector(".badge-messi .pin-avatar-img");
      if (messiImg) {
        var isExternal = /^https?:\/\//i.test(assets.messiPhoto);
        messiImg.setAttribute(
          "src",
          isExternal ? assets.messiPhoto : normalizePath(assets.messiPhoto)
        );
      }
    }
  }

  fetch("data/assets.json")
    .then(function (r) {
      if (!r.ok) throw new Error("Failed to load assets.json");
      return r.json();
    })
    .then(applyAssets)
    .catch(function (err) {
      console.error("Error loading site assets:", err);
    });
})();
