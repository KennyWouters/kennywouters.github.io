// Carte « Labo IFC » de la page Projets : liste des matières et des outils lue en direct
// sur https://labo-ifc.github.io/project.json (généré depuis l'accueil du Labo IFC).
// Les puces écrites dans le HTML restent affichées si la lecture échoue.
(function () {
  var SITE = "https://labo-ifc.github.io/";
  var list = document.querySelector('ul.features[data-live="labo-ifc"]');
  if (!list || !window.fetch) return;

  function lowerFirst(s) { return s.charAt(0).toLowerCase() + s.slice(1); }

  // Une puce par matière : « Chimie : Hydrocarbures – le pétrole… ; Autre outil – … »
  function subjectItem(subject) {
    var li = document.createElement("li");
    li.dataset.subject = subject.id;
    var name = document.createElement("strong");
    name.textContent = subject.title;
    li.append(name, " : ");
    subject.tools.forEach(function (tool, i) {
      if (i) li.append(" ; ");
      var link = document.createElement("a");
      link.href = tool.url.indexOf(SITE) === 0 ? tool.url : SITE;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = tool.title + (tool.beta ? " (bêta)" : "");
      li.append(link, " – " + lowerFirst(tool.summary));
    });
    return li;
  }

  fetch(SITE + "project.json")
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      var subjects = (data.subjects || []).filter(function (s) { return s.tools && s.tools.length; });
      if (!subjects.length) return;
      var old = list.querySelectorAll("li[data-subject]");
      var anchor = old.length ? old[old.length - 1].nextSibling : list.firstChild;
      old.forEach(function (li) { li.remove(); });
      subjects.forEach(function (s) { list.insertBefore(subjectItem(s), anchor); });
    })
    .catch(function () {});
})();
