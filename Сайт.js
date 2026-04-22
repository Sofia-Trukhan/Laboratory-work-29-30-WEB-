function showPage(pageId) {
  // ховаємо всі секції
  var sections = document.getElementsByTagName("section");
  for (var i = 0; i < sections.length; i++) {
    sections[i].className = "";
  }
  // показуємо потрібну секцію
  document.getElementById(pageId).className = "active";
}