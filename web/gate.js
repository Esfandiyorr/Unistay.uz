// Runs before the page paints: show the welcome screen once per browser session.
(function () {
  var root = document.documentElement;
  var seen = false;
  try { seen = window.sessionStorage.getItem('unistay:intro') === '1'; } catch (error) { seen = false; }
  // A link to a section or a form result goes straight to the content.
  if (window.location.hash || window.location.search) seen = true;
  root.classList.add(seen ? 'intro-done' : 'intro-on');
}());
