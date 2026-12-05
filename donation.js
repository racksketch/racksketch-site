(() => {
  const dialog = document.getElementById('support');
  const button = document.querySelector('[data-donate]');
  const widget = document.getElementById('donation-widget');
  const cloud = document.getElementById('cloudtips-link');
  const cloudDescription = document.getElementById('cloudtips-description');
  const toggle = document.getElementById('yoomoney-toggle');
  const description = document.getElementById('yoomoney-description');
  if (!dialog || !button || !widget || !cloud || !toggle || typeof dialog.showModal !== 'function') return;
  let yooUrl, cloudUrl;
  try {
    const url = new URL(window.rackSketchDonation?.url || '');
    if (url.origin === 'https://yoomoney.ru' && !url.username && !url.password && url.pathname === '/quickpay/fundraise/button' && url.searchParams.get('billNumber')) yooUrl = url;
  } catch { /* Invalid URL disables this provider. */ }
  try {
    const url = new URL(window.rackSketchDonation?.cloudTipsUrl || '');
    if (url.origin === 'https://pay.cloudtips.ru' && !url.username && !url.password && /^\/p\/[a-zA-Z0-9]+\/?$/.test(url.pathname)) cloudUrl = url;
  } catch { /* Invalid URL disables this provider. */ }
  if (!yooUrl && !cloudUrl) return;
  button.hidden = false;
  if (cloudUrl) { cloud.href = cloudUrl.href; cloud.hidden = false; cloudDescription.hidden = false; }
  if (yooUrl) toggle.hidden = false;
  const fit = () => {
    const frame = widget.querySelector('iframe');
    if (!frame || !dialog.open || widget.hidden) return;
    const scale = Math.min(1, widget.clientWidth / 330);
    frame.style.transform = `scale(${scale})`;
    widget.style.height = `${Math.ceil(50 * scale)}px`;
  };
  const resetWidget = () => {
    widget.replaceChildren(); widget.hidden = true; description.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
  };
  const openWidget = () => {
    if (!yooUrl) return;
    widget.hidden = false; description.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    if (!widget.querySelector('iframe')) {
      const frame = document.createElement('iframe');
      frame.title = 'ЮMoney — добровольная поддержка RackSketch';
      frame.width = '330'; frame.height = '50';
      frame.setAttribute('frameborder', '0');
      frame.setAttribute('allowtransparency', 'true');
      frame.setAttribute('scrolling', 'no');
      frame.referrerPolicy = 'no-referrer';
      frame.src = yooUrl.href;
      widget.append(frame);
    }
    fit();
  };
  button.addEventListener('click', () => { dialog.showModal(); if (!cloudUrl && yooUrl) openWidget(); });
  toggle.addEventListener('click', () => { if (widget.hidden) openWidget(); else resetWidget(); });
  dialog.querySelector('.support-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
  dialog.addEventListener('close', () => { resetWidget(); button.focus(); });
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(widget);
  else addEventListener('resize', fit);
})();
