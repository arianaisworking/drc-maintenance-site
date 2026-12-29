// The store page at /business-lab: order box, sign-up form and the community card.
(() => {
  const $ = id => document.getElementById(id), v = id => $(id).value.trim();
  const box = $('order'), form = $('wf'), msg = $('msg'), send = form.querySelector('[type=submit]'), pick = $('w8'), ready = $('ready');

  // Which link brought them: ?from=group on the group's pinned post, ?from=reel on reels.
  const from = (() => {
    const q = new URLSearchParams(location.search).get('from');
    if (q) return q.toLowerCase();
    let h = ''; try { h = new URL(document.referrer).hostname; } catch {}
    return /(^|\.)facebook\.com$/.test(h) ? 'facebook' : /(^|\.)google\./.test(h) ? 'google' : '';
  })();
  // People already in the group don't need the invitation.
  if (from === 'group') {
    $('fbh').textContent = 'Good to see someone from the community.';
    $('fbp').textContent = 'The library is free and starts at the very beginning. Read a chapter, do the one thing at the end, then come tell the group how it went.';
    const a = $('fba'); a.className = 'btn'; a.textContent = 'Start chapter 1'; a.removeAttribute('target'); a.href = document.querySelector('.shelf a').href;
  }

  const sync = () => {
    const b = document.querySelector(`[data-pick="${pick.value}"]`);
    $('oh').textContent = b.textContent;
    $('on').textContent = pick.value === 'Group workshop' ? 'Nothing is due today. We email you the date with a payment link, and your seat is saved once you pay.' : 'Tell us where you are. We email you the next step.';
    ready.hidden = pick.value !== 'Full build-out';
  };
  pick.addEventListener('change', sync);
  document.addEventListener('click', e => {
    const p = e.target.closest('[data-pick]');
    if (p) { pick.value = p.dataset.pick; sync(); box.showModal(); }
    if (e.target === box || e.target.closest('.x')) box.close();
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!v('w1') || !v('w4') || !/^\S+@\S+\.\S+$/.test(v('w2'))) { msg.textContent = 'Please add your first name, your trade and a valid email.'; return; }
    if (!ready.hidden && !$('w9').checked) { msg.textContent = 'Please tick the box to request an onboarding call.'; return; }
    send.disabled = true; send.textContent = 'Sending'; msg.textContent = '';
    try {
      const r = await fetch('/api/business-lab', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
        firstName: v('w1'), email: v('w2'), company: v('w3'), want: pick.value, trade: v('w4'), phone: v('w7'), question: v('w5'), hp: v('w6'), from }) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error('not sent');
      form.className = 'done';
      form.innerHTML = '<button class="x" type="button" aria-label="Close">&times;</button><h2 id="oh" tabindex="-1">We have your request</h2><p>Check your email for the next step. Until then, come hang out in our Facebook community.</p><a class="btn blue" href="https://www.facebook.com/groups/1577916047013189/" target="_blank" rel="noopener">Join the community</a>';
      form.querySelector('h2').focus();
      try { window.fbq && window.fbq('track', 'Lead', { content_name: 'DRC Business Lab' }); } catch {}
    } catch {
      msg.textContent = 'That did not send. Please try again, or email claudia@drcmaintenance.com.';
      send.disabled = false; send.textContent = 'Send';
    }
  });
})();
