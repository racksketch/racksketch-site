(() => {
  const dialog = document.getElementById('support');
  const button = document.querySelector('[data-donate]');
  const widget = document.getElementById('donation-widget');
  if (!dialog || !button || !widget || typeof dialog.showModal !== 'function') return;
  let url;
  try { url = new URL(window.rackSketchDonation?.url || ''); } catch { return; }
  if (url.origin !== 'https://yoomoney.ru' || url.username || url.password || url.pathname !== '/quickpay/fundraise/button' || !url.searchParams.get('billNumber')) return;
  button.hidden = false;
  const fit = () => {
    const frame = widget.querySelector('iframe');
    if (!frame || !dialog.open) return;
    const scale = Math.min(1, widget.clientWidth / 330);
    frame.style.transform = `scale(${scale})`;
    widget.style.height = `${Math.ceil(50 * scale)}px`;
  };
  button.addEventListener('click', () => {
    dialog.showModal();
    if (!widget.querySelector('iframe')) {
      const frame = document.createElement('iframe');
      frame.title = 'ЮMoney — добровольная поддержка RackSketch';
      frame.width = '330'; frame.height = '50';
      frame.setAttribute('frameborder', '0');
      frame.setAttribute('allowtransparency', 'true');
      frame.setAttribute('scrolling', 'no');
      frame.referrerPolicy = 'no-referrer';
      frame.src = url.href;
      widget.append(frame);
    }
    fit();
  });
  dialog.querySelector('.support-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
  dialog.addEventListener('close', () => { widget.replaceChildren(); button.focus(); });
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(widget);
  else addEventListener('resize', fit);
})();
