(function () {
  var KEY = "gt-lang";
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var lang = saved || ((navigator.language || "tr").toLowerCase().indexOf("tr") === 0 ? "tr" : "en");
  if (location.hash === "#en") lang = "en";
  function apply(l) {
    document.body.classList.toggle("lang-en", l === "en");
    document.documentElement.lang = l;
    var b = document.querySelector(".lang");
    if (b) b.textContent = l === "en" ? "TR" : "EN";
    var t = document.body.getAttribute("data-title-" + l);
    if (t) document.title = t;
  }
  document.addEventListener("DOMContentLoaded", function () {
    apply(lang);
    var b = document.querySelector(".lang");
    if (b) b.addEventListener("click", function () {
      lang = lang === "en" ? "tr" : "en";
      try { localStorage.setItem(KEY, lang); } catch (e) {}
      apply(lang);
      if (document.querySelector(".doc")) window.scrollTo(0, 0);
    });
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  });
})();
