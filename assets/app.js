(function () {
  var customer = document.getElementById('pick-customer');
  var merchant = document.getElementById('pick-merchant');

  // Open a given tab straight from the address, e.g. /#store-owner
  function fromHash() {
    var h = (location.hash || '').toLowerCase();
    if (h === '#store-owner' || h === '#merchant') merchant.checked = true;
    else if (h === '#customer') customer.checked = true;
  }
  fromHash();
  window.addEventListener('hashchange', fromHash);

  function remember() {
    var tag = merchant.checked ? '#store-owner' : '#customer';
    if (history.replaceState) history.replaceState(null, '', tag);
  }
  customer.addEventListener('change', remember);
  merchant.addEventListener('change', remember);

  // On Android, show Google Play first in each panel.
  if (/Android/.test(navigator.userAgent || '')) {
    var rows = document.querySelectorAll('.stores');
    for (var i = 0; i < rows.length; i++) {
      var play = rows[i].querySelector('[data-store="android"]');
      if (play) rows[i].insertBefore(play, rows[i].firstChild);
    }
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
