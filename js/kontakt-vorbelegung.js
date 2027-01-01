(function () {
  var params = new URLSearchParams(location.search);
  var interest = params.get("interesse") || params.get("app");
  if (interest) {
    var note = document.getElementById("interest-note");
    note.textContent = "Vorausgewählt: " + interest + " – wird als Betreff für dein Anliegen vorgeschlagen.";
    note.style.display = "block";
  }
  window.__contactInterest = interest || "";
})();
