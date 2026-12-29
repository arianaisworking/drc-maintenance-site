// Phone menu and quote form for the pages built by scripts/business-pages.mjs.
(() => {
  const menu = document.querySelector('.menu'), list = document.getElementById('nl');
  menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(list.classList.toggle('open'))));
  list.addEventListener('click', e => { if (e.target.closest('a')) { list.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); } });

  const form = document.getElementById('qf');
  if (!form) return;
  const v = id => document.getElementById(id).value.trim();
  const msg = document.getElementById('msg'), btn = form.querySelector('button');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!v('q1') || !/^\S+@\S+\.\S+$/.test(v('q3'))) { msg.textContent = 'Please add your first name and a valid email.'; return; }
    btn.disabled = true; btn.textContent = 'Sending'; msg.textContent = '';
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
        firstName: v('q1'), lastName: v('q2'), email: v('q3'), phone: v('q4'), company: v('q5'), propertyType: v('q6'),
        service: form.dataset.service, message: v('q7') + '\n\nPage: ' + form.dataset.page }) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error('not sent');
      form.innerHTML = '<h3>Request received</h3><p>Thank you. We will be in touch within one business day.</p>'; form.tabIndex = -1; form.focus();
      try { window.fbq && window.fbq('track', 'Lead', { content_name: 'Quote request: ' + form.dataset.page, value: 0, currency: 'USD' }); } catch {}
    } catch {
      msg.textContent = 'That did not send. Please try again, or call (940) 240-8882.';
      btn.disabled = false; btn.textContent = 'Send request';
    }
  });
})();
