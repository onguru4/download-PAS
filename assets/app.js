// Put the visitor's own store first on Android; iPhone/desktop keep the default order.
(function () {
  var list = document.querySelector('.stores');
  var ios = document.getElementById('ios');
  var android = document.getElementById('android');
  if (/Android/.test(navigator.userAgent || '') && list && ios && android) {
    list.insertBefore(android, ios);
  }
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
