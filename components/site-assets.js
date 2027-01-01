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

  function applySocialLinks(social) {
    if (!social || typeof social !== "object") return;

    var iconMap = {
      facebook: "fa-facebook-official",
      linkedin: "fa-linkedin-square",
      instagram: "fa-instagram",
      twitter: "fa-twitter",
      github: "fa-github",
      whatsapp: "fa-whatsapp",
    };

    Object.keys(iconMap).forEach(function (key) {
      var url = typeof social[key] === "string" ? social[key].trim() : "";
      var icons = document.querySelectorAll("ul.social li a ." + iconMap[key]);
      icons.forEach(function (icon) {
        var link = icon.closest("a");
        var item = icon.closest("li");
        if (!link || !item) return;

        if (url) {
          link.setAttribute("href", url);
          item.style.display = "";
        } else {
          item.style.display = "none";
        }
      });
    });

    if (typeof social.instagram === "string" && social.instagram.trim()) {
      var footerLink = document.querySelector(".footer-left a");
      if (footerLink) footerLink.setAttribute("href", social.instagram.trim());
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

  fetch("data/social.json")
    .then(function (r) {
      if (!r.ok) throw new Error("Failed to load social.json");
      return r.json();
    })
    .then(applySocialLinks)
    .catch(function (err) {
      console.error("Error loading social links:", err);
    });
})();
