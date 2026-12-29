// 분야별 카드 필터. JS 가 꺼져 있으면 버튼이 보이지 않고 카드 전부가 보인다(점진적 향상).
(function () {
  var bar = document.getElementById("filter");
  if (!bar) return;
  var cards = Array.prototype.slice.call(document.querySelectorAll(".cards .card"));
  var status = document.getElementById("filter-status");
  var buttons = Array.prototype.slice.call(bar.querySelectorAll("button"));
  bar.hidden = false;
  buttons.forEach(function (b) {
    var f = b.getAttribute("data-field");
    b.querySelector("span").textContent = f === "전체" ? cards.length : cards.filter(function (c) { return c.getAttribute("data-field") === f; }).length;
  });
  function apply(field, push) {
    var n = 0;
    cards.forEach(function (c) {
      var show = field === "전체" || c.getAttribute("data-field") === field;
      c.hidden = !show;
      if (show) n++;
    });
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-field") === field)); });
    status.textContent = field === "전체" ? "성과물 " + n + "건 모두 표시" : field + " 성과물 " + n + "건 표시";
    if (push) history.replaceState(null, "", field === "전체" ? location.pathname + location.search + "#works" : "#field=" + encodeURIComponent(field));
  }
  buttons.forEach(function (b) { b.addEventListener("click", function () { apply(b.getAttribute("data-field"), true); }); });
  var m = /^#field=(.+)$/.exec(location.hash);
  var want = m ? decodeURIComponent(m[1]) : "전체";
  apply(buttons.some(function (b) { return b.getAttribute("data-field") === want; }) ? want : "전체", false);
})();
