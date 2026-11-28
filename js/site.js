// Certificate viewer: opens the full certificate in a dialog instead of leaving the page.
(function () {
  var viewer = document.getElementById("viewer");
  if (!viewer || typeof viewer.showModal !== "function") return; // links still open the image directly

  var image = document.getElementById("viewer-image");
  var title = document.getElementById("viewer-title");
  var close = document.getElementById("viewer-close");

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

  close.addEventListener("click", function () { viewer.close(); });
  viewer.addEventListener("click", function (event) {
    if (event.target === viewer) viewer.close();
  });
})();
