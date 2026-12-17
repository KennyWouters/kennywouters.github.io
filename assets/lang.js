// Langue du site (français / anglais) : chaque page française a son équivalent dans en/.
// Chargé dans le <head>, après les <link rel="alternate" hreflang>, pour rediriger avant l'affichage.
// À l'arrivée sur le site : le choix mémorisé, sinon la langue du navigateur (français, sinon anglais).
// Pendant la navigation interne, aucune redirection : seul le sélecteur FR | EN change de langue.
(function () {
  var root = document.documentElement;
  var page = root.lang === "en" ? "en" : "fr";

  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}

  var internal = false;
  try { internal = !!document.referrer && new URL(document.referrer).host === location.host; } catch (e) {}
  var bot = /bot|crawl|spider|slurp|preview/i.test(navigator.userAgent);

  if (!internal && !bot && location.protocol !== "file:") {
    var browser = (navigator.languages && navigator.languages[0]) || navigator.language || "";
    var wanted = saved === "fr" || saved === "en" ? saved : (/^fr\b/i.test(browser) ? "fr" : "en");
    if (wanted !== page) {
      var alt = document.querySelector('link[rel="alternate"][hreflang="' + wanted + '"]');
      if (alt) {
        // Même chemin que l'URL de production, mais sur l'origine courante (aussi en local)
        location.replace(location.origin + new URL(alt.href).pathname + location.hash);
        return;
      }
    }
  }

  // Un clic sur le sélecteur mémorise la langue choisie
  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest(".lang-switch a[hreflang]");
    if (!link) return;
    try { localStorage.setItem("lang", link.getAttribute("hreflang")); } catch (e) {}
  });
})();
