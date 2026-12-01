(function () {
  // On Android, show Google Play first.
  if (/Android/.test(navigator.userAgent || '')) {
    var list = document.querySelector('.stores');
    var play = list && list.querySelector('[data-store="android"]');
    if (play) list.insertBefore(play, list.firstChild);
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
