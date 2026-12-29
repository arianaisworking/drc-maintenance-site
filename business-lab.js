// Phone menu and sign-up form for /business-lab.
(() => {
  const menu = document.querySelector('.menu'), list = document.getElementById('nl');
  menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(list.classList.toggle('open'))));
  list.addEventListener('click', e => { if (e.target.closest('a')) { list.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); } });

  const form = document.getElementById('wf'), msg = document.getElementById('msg'), btn = form.querySelector('button');
  const v = id => document.getElementById(id).value.trim();
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!v('w1') || !v('w4') || !/^\S+@\S+\.\S+$/.test(v('w2'))) { msg.textContent = 'Please add your first name, a valid email and your trade.'; return; }
    btn.disabled = true; btn.textContent = 'Sending'; msg.textContent = '';
    try {
      const r = await fetch('/api/business-lab', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
        firstName: v('w1'), email: v('w2'), company: v('w3'), trade: v('w4'), phone: v('w7'), question: v('w5'), hp: v('w6') }) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error('not sent');
      form.innerHTML = '<h3 tabindex="-1">Your seat is saved</h3><p>We will email you the date and your link to join. While you wait, join our free Facebook group for contractors.</p><p><a class="btn" href="https://www.facebook.com/groups/1577916047013189/" target="_blank" rel="noopener">Join the Facebook group</a></p>';
      form.querySelector('h3').focus();
      try { window.fbq && window.fbq('track', 'CompleteRegistration', { content_name: 'DRC Business Lab' }); } catch {}
    } catch {
      msg.textContent = 'That did not send. Please try again, or email claudia@drcmaintenance.com.';
      btn.disabled = false; btn.textContent = 'Save my free seat';
    }
  });
})();
