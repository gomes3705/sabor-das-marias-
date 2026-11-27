(function () {
  var d = document.getElementById("dock");
  if (!d) return;
  var hid = {},
    n = 0;
  function upd() {
    d.classList.toggle("on", window.scrollY > 600 && n === 0);
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var id = e.target.id;
        if (e.isIntersecting && !hid[id]) {
          hid[id] = 1;
          n++;
        } else if (!e.isIntersecting && hid[id]) {
          delete hid[id];
          n--;
        }
      });
      upd();
    });
    ["local", "avalie", "contato"].forEach(function (i) {
      var t = document.getElementById(i);
      if (t) io.observe(t);
    });
  }
  window.addEventListener("scroll", upd, { passive: true });
  upd();
})();
