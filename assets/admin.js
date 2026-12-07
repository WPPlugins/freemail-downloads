(function () {
  const button = document.getElementById('ostertag-freemail-downloads-copy-shortcode');
  const code = document.getElementById('ostertag-freemail-downloads-shortcode');
  const status = document.getElementById('ostertag-freemail-downloads-copy-status');
  if (!button || !code || !status) return;
  button.addEventListener('click', function () {
    const value = code.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(function () {
        status.textContent = 'Shortcode copié !';
      }).catch(function () { fallbackCopy(value); });
    } else { fallbackCopy(value); }
  });
  function fallbackCopy(value) {
    const area = document.createElement('textarea');
    area.value = value;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try { document.execCommand('copy'); status.textContent = 'Shortcode copié !'; }
    catch (e) { status.textContent = 'Copiez le shortcode manuellement.'; }
    area.remove();
  }
}());
