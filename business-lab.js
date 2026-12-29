// Phone menu and sign-up form for /business-lab.
(() => {
  const menu = document.querySelector('.menu'), list = document.getElementById('nl');
  menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(list.classList.toggle('open'))));
  list.addEventListener('click', e => { if (e.target.closest('a')) { list.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); } });

  const form = document.getElementById('wf'), msg = document.getElementById('msg'), btn = form.querySelector('button');
  const v = id => document.getElementById(id).value.trim();
  const pick = document.getElementById('w8'), ready = document.getElementById('ready');
  // Which link brought them: ?from=group on the group's pinned post, ?from=reel on reels.
  const from = (() => {
    const q = new URLSearchParams(location.search).get('from');
    if (q) return q.toLowerCase();
    let h = ''; try { h = new URL(document.referrer).hostname; } catch {}
    return /(^|\.)facebook\.com$/.test(h) ? 'facebook' : /(^|\.)google\./.test(h) ? 'google' : '';
  })();
  const sync = () => { ready.hidden = pick.value !== 'Full build-out'; };
  pick.addEventListener('change', sync); sync();
  document.addEventListener('click', async e => {
    const p = e.target.closest('[data-pick]'), c = e.target.closest('[data-copy]');
    if (p) { pick.value = p.dataset.pick; sync(); }
    if (c) {
      try { await navigator.clipboard.writeText(document.getElementById(c.dataset.copy).textContent); c.textContent = 'Copied'; }
      catch { c.textContent = 'Press and hold the text to copy'; }
      setTimeout(() => { c.textContent = 'Copy'; }, 2500);
    }
  });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!v('w1') || !v('w4') || !/^\S+@\S+\.\S+$/.test(v('w2'))) { msg.textContent = 'Please add your first name, a valid email and your trade.'; return; }
    if (!ready.hidden && !document.getElementById('w9').checked) { msg.textContent = 'Please tick the box to request an onboarding call.'; return; }
    btn.disabled = true; btn.textContent = 'Sending'; msg.textContent = '';
    try {
      const r = await fetch('/api/business-lab', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
        firstName: v('w1'), email: v('w2'), company: v('w3'), want: pick.value, trade: v('w4'), phone: v('w7'), question: v('w5'), hp: v('w6'), from }) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error('not sent');
      form.innerHTML = '<h3 tabindex="-1">We have your request</h3><p>Check your email for the next step. While you wait, join our free Facebook group for contractors.</p><p><a class="btn" href="https://www.facebook.com/groups/1577916047013189/" target="_blank" rel="noopener">Join the Facebook group</a></p>';
      form.querySelector('h3').focus();
      try { window.fbq && window.fbq('track', 'Lead', { content_name: 'DRC Business Lab' }); } catch {}
    } catch {
      msg.textContent = 'That did not send. Please try again, or email claudia@drcmaintenance.com.';
      btn.disabled = false; btn.textContent = 'Send';
    }
  });
})();
