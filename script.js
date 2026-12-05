(() => {
  const release = window.rackSketchDownload;
  if (release && Number.isInteger(release.sizeBytes) && release.sizeBytes > 0 &&
      /^[0-9a-f]{64}$/i.test(release.sha256)) {
    const size = new Intl.NumberFormat('ru-RU', {maximumFractionDigits: 1}).format(release.sizeBytes / 1048576);
    document.querySelector('[data-size]').textContent = '· ' + size + ' МиБ';
    document.querySelector('[data-sha256]').textContent = release.sha256;
    document.querySelector('[data-integrity]').hidden = false;
  }
})();
