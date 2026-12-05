// Click-to-enlarge for screenshots. Without JS the links open the image in a new tab.
(function () {
  var dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  dlg.setAttribute('aria-label', 'Enlarged image');
  dlg.innerHTML = '<img alt=""><button type="button" class="lightbox-close" aria-label="Close">Close</button>';
  document.body.appendChild(dlg);
  var img = dlg.querySelector('img');
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a.shot-link');
    if (link && dlg.showModal) {
      e.preventDefault();
      img.src = link.href;
      img.alt = link.querySelector('img').alt;
      dlg.showModal();
    } else if (e.target === dlg || e.target === img || e.target.closest('.lightbox-close')) {
      dlg.close();
    }
  });
})();
