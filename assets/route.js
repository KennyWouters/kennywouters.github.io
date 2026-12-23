// Accueil : dessine le parcours comme une ligne de tuyauterie en perspective isométrique.
// Les étapes sont lues dans la liste #route-steps (la seule à modifier) ; cette liste reste
// affichée telle quelle sur petit écran, à l'impression ou sans JavaScript.
(function () {
  var list = document.getElementById("route-steps");
  var steps = list ? Array.prototype.slice.call(list.querySelectorAll("a")) : [];
  if (steps.length < 2) return;

  var NS = "http://www.w3.org/2000/svg";
  var WIDTH = 1120, LEFT = 62, RIGHT = 60, MIDDLE = 215, TOP = 26, BOTTOM = 378;
  // Dernière étape au bout du tuyau, les autres au milieu d'un tronçon de 2 unités
  var UNIT = (WIDTH - LEFT - RIGHT) / ((steps.length - 1) * 2 * 0.866);

  function make(name, attributes, parent) {
    var element = document.createElementNS(NS, name);
    for (var key in attributes) element.setAttribute(key, attributes[key]);
    if (parent) parent.appendChild(element);
    return element;
  }

  // Un tronçon sur deux descend, l'autre remonte ; un tuyau vertical tous les deux tronçons
  var x = LEFT, y = MIDDLE, points = [[x, y]], joints = [];
  for (var i = 0; i < steps.length - 1; i++) {
    var slope = i % 2 ? -1 : 1;
    if (i && i % 2 === 0) {
      y += (i % 4 === 2 ? -1 : 1) * UNIT;
      points.push([x, y]);
    }
    joints.push([x + 0.866 * UNIT, y + slope * UNIT / 2, slope]);
    x += 2 * 0.866 * UNIT;
    y += slope * UNIT;
    points.push([x, y]);
  }
  joints.push([x, y, slope]);

  var svg = make("svg", { "class": "route-plan", viewBox: "0 0 " + WIDTH + " 440", role: "group", "aria-labelledby": "route-title" });
  var path = "M" + points.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join("L");
  ["pipe-edge", "pipe-fill", "pipe-axis"].forEach(function (name) { make("path", { d: path, "class": name }, svg); });

  joints.forEach(function (joint, index) {
    var above = index % 2 === 0;
    var first = index === 0, last = index === steps.length - 1;
    var textX = first ? joint[0] - 70 : last ? WIDTH - 8 : joint[0];
    var textY = above ? TOP : BOTTOM;

    var link = make("a", { href: steps[index].getAttribute("href"), "class": "route-step" }, svg);
    // Zone cliquable : l'étiquette et la bride
    make("rect", { "class": "route-hit", x: first ? textX - 8 : last ? textX - 160 : textX - 90, y: textY - 18, width: 180, height: 60, rx: 4 }, link);
    make("line", {
      "class": "route-leader", x1: joint[0], x2: joint[0],
      y1: joint[1] + (above ? -20 : 20), y2: above ? textY + 48 : textY - 18
    }, link);
    var flange = make("g", { transform: "translate(" + joint[0] + " " + joint[1] + ") rotate(" + joint[2] * 30 + ")" }, link);
    make("rect", { "class": "route-flange", x: -8, y: -21, width: 7, height: 42 }, flange);
    make("rect", { "class": "route-flange", x: 1, y: -21, width: 7, height: 42 }, flange);

    Array.prototype.forEach.call(steps[index].children, function (part, line) {
      make("text", {
        "class": "route-" + part.className, x: textX, y: textY + line * 19,
        "text-anchor": first ? "start" : last ? "end" : "middle"
      }, link).textContent = part.textContent;
      if (line < 2) link.appendChild(document.createTextNode(" "));
    });
  });

  list.parentNode.insertBefore(svg, list);
  list.classList.add("has-plan");
})();
