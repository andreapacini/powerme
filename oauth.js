(function () {
  var h = location.hash || ('#' + (location.search || '').slice(1));
  try { history.replaceState(null, '', location.pathname); } catch (e) {}
  if (window.opener) { window.opener.postMessage({ pmGoogle: h }, location.origin); window.close(); }
})();
