(function () {
  function formatCount(value) {
    var num = parseInt(value, 10);
    if (isNaN(num) || num < 0) num = 0;
    return num < 10 ? "0" + num : String(num);
  }

  function updateCounter(id, value) {
    var el = document.getElementById(id);
    if (!el) return;
    var formatted = formatCount(value);
    el.textContent = formatted;
    if (window.jQuery) {
      window.jQuery(el).data("counterupTo", formatted);
    }
  }

  function initStats() {
    Promise.all([
      fetch("data/projects.json")
        .then(function (r) {
          return r.ok ? r.json() : null;
        })
        .catch(function () {
          return null;
        }),
      fetch("data/achievements.json")
        .then(function (r) {
          return r.ok ? r.json() : null;
        })
        .catch(function () {
          return null;
        }),
      fetch("data/stats.json")
        .then(function (r) {
          return r.ok ? r.json() : null;
        })
        .catch(function () {
          return null;
        }),
    ]).then(function (results) {
      var projectsData = results[0];
      var achievementsData = results[1];
      var statsData = results[2];

      if (projectsData) {
        var projects = Array.isArray(projectsData)
          ? projectsData
          : projectsData.items || [];
        updateCounter("stat-completed-projects", projects.length);
      }

      if (achievementsData) {
        var achievements = Array.isArray(achievementsData)
          ? achievementsData
          : achievementsData.items || [];
        updateCounter("stat-awards-received", achievements.length);
      }

      if (statsData) {
        if (typeof statsData.inProgress !== "undefined") {
          updateCounter("stat-in-progress", statsData.inProgress);
        }
        if (typeof statsData.experience !== "undefined") {
          updateCounter("stat-experience", statsData.experience);
        }
      }
    });
  }

  initStats();
})();
