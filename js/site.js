// Menu toggle, slow reveals on scroll, certificate viewer.
(function () {
  // Menu on smaller screens
  var btn = document.querySelector(".menu-btn");
  var links = document.getElementById("site-links");
  if (btn && links) {
    btn.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Close" : "More";
    });
  }

  // Reveals: only when motion is welcome and the browser can observe
  var root = document.documentElement;
  if (root.classList.contains("motion")) {
    var items = document.querySelectorAll(".reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
    // A page opened on a #link shows its target at once
    if (location.hash) {
      var t = document.getElementById(location.hash.slice(1));
      if (t) { t.classList.add("in"); t.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); }); }
    }
  }

  // Certificate viewer
  var viewer = document.getElementById("viewer");
  if (!viewer || typeof viewer.showModal !== "function") return;
  var image = document.getElementById("viewer-image");
  var title = document.getElementById("viewer-title");
  document.querySelectorAll(".cert a.open").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      var thumb = link.querySelector("img");
      image.src = link.getAttribute("href");
      image.alt = thumb ? thumb.alt : "";
      title.textContent = link.getAttribute("data-title") || "";
      try { viewer.showModal(); } catch (e) { window.location.href = link.href; }
    });
  });
  document.getElementById("viewer-close").addEventListener("click", function () { viewer.close(); });
  viewer.addEventListener("click", function (event) { if (event.target === viewer) viewer.close(); });
})();
