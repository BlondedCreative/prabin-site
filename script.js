(function () {
  var doc = document.getElementById("doc");
  var editor = document.getElementById("editor");
  document.title = SITE.title;
  var textLines = [], lineCount = 0;

  function line(text) { var p = document.createElement("p"); p.textContent = text; textLines.push(text); lineCount++; return p; }
  function gap() { var d = document.createElement("div"); d.className = "gap"; textLines.push(""); lineCount++; return d; }
  function linkEl(item) {
    var a = document.createElement("a"); a.href = item.url; a.textContent = item.label || item.url;
    if (item.url && item.url.charAt(0) !== "#") { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }
  // "name - link" on one line, like in notepad
  function nameLink(item, sep) {
    var p = document.createElement("p");
    p.appendChild(document.createTextNode(item.name + sep));
    p.appendChild(linkEl(item));
    textLines.push(item.name + sep + (item.label || item.url)); lineCount++;
    return p;
  }

  /* ----- galleries: wheel/trackpad/touch scroll horizontally; click expands ----- */
  function gallery(images) {
    var g = document.createElement("div"); g.className = "gallery";
    images.forEach(function (it) {
      var img = document.createElement("img"); img.src = it; img.alt = ""; img.draggable = false;
      img.addEventListener("click", function () { openBox(it); });
      g.appendChild(img);
    });
    g.addEventListener("wheel", function (e) {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;          // trackpad sideways: native
      var max = g.scrollWidth - g.clientWidth;
      if (max <= 0) return;
      if ((e.deltaY < 0 && g.scrollLeft <= 0) || (e.deltaY > 0 && g.scrollLeft >= max - 1)) return; // at the ends, page scrolls
      e.preventDefault();
      g.scrollLeft += e.deltaY;
    }, { passive: false });
    return g;
  }

  /* ----- expanded view ----- */
  var box = document.getElementById("lightbox");
  var boxImg = box.querySelector("img");
  function openBox(src) { boxImg.src = src; box.hidden = false; }
  function closeBox() { box.hidden = true; boxImg.removeAttribute("src"); }
  box.addEventListener("click", closeBox);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeBox(); });

  function linkSection(sec) {
    doc.appendChild(line(sec.heading));
    sec.items.forEach(function (it) { doc.appendChild(nameLink(it, "- ")); doc.appendChild(line(it.desc)); });
  }

  SITE.intro.forEach(function (t) { doc.appendChild(line(t)); });
  doc.appendChild(gap());

  doc.appendChild(line(SITE.projects.heading));
  SITE.projects.items.forEach(function (it) { doc.appendChild(nameLink(it, " - ")); doc.appendChild(line(it.desc)); });
  doc.appendChild(gap());

  doc.appendChild(line(SITE.fashion.heading));
  doc.appendChild(line(SITE.fashion.text));
  doc.appendChild(gallery(SITE.fashion.images));

  linkSection(SITE.music); doc.appendChild(gap());
  linkSection(SITE.writing); doc.appendChild(gap());

  doc.appendChild(line(SITE.art.heading));
  doc.appendChild(line(SITE.art.text));
  doc.appendChild(gallery(SITE.art.images));

  // status bar numbers, like the real thing
  var chars = textLines.join("\r\n").length;
  document.getElementById("st-chars").textContent = chars + " characters";
  document.getElementById("st-pos").textContent = "Ln " + (lineCount + 1) + ", Col 1";
})();
