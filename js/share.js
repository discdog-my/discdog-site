(function () {
  document.querySelectorAll('[data-share]').forEach(function (b) {
    var label = b.textContent;
    b.addEventListener('click', function () {
      var t = b.dataset.title, txt = b.dataset.text, url = b.dataset.url;
      if (navigator.share) {
        navigator.share({ title: t, text: txt, url: url }).catch(function () {});
        return;
      }
      var full = txt + '\n' + url;
      var done = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = label; }, 2000); };
      if (navigator.clipboard) navigator.clipboard.writeText(full).then(done, function () { prompt('Copy this link:', url); });
      else prompt('Copy this link:', url);
    });
  });
  if (/Android/i.test(navigator.userAgent)) {
    document.querySelectorAll('[data-gcal]').forEach(function (a) {
      a.href = a.dataset.gcal; a.removeAttribute('download');
      a.target = '_blank'; a.rel = 'noopener';
    });
  }
})();
