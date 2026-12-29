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
  let via = ''; // the page's own banner, when that is the button they pressed
  // People already in the group don't need the invitation.
  if (from === 'group') {
    $('fbh').textContent = 'Good to see someone from the community.';
    $('fbp').textContent = 'The library is free and starts at the very beginning. Read a chapter, do the one thing at the end, then come tell the group how it went.';
    const a = $('fba'); a.className = 'btn'; a.textContent = 'Start chapter 1'; a.removeAttribute('target'); a.href = document.querySelector('.shelf a').href;
  }

  // Swap a button's label with a quick blur, so the press answers right away.
  const label = t => { send.innerHTML = '<span class="swap"></span>'; send.firstChild.textContent = t; };
  const sync = () => {
    const b = document.querySelector(`[data-pick="${pick.value}"]`);
    $('oh').textContent = b.textContent;
    $('on').textContent = pick.value === 'Group workshop' ? 'Nothing is due today. We email you a payment link for the first class, and your seat is saved once you pay.' : /workshop$/.test(pick.value) ? 'Nothing is due today. We email you the date and the price when they are set.' : 'Tell us where you are. We email you the next step.';
    ready.hidden = pick.value !== 'Full build-out';
  };
  pick.addEventListener('change', sync);
  document.addEventListener('click', e => {
    const p = e.target.closest('[data-pick]');
    const b = e.target.closest('.btn');
    if (b) { b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); }
    if (p) { via = p.dataset.from || ''; pick.value = p.dataset.pick; sync(); box.showModal(); }
    if (e.target === box || e.target.closest('.x')) box.close();
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    // Say what is wrong next to each box, then put the visitor on the first one.
    const wrong = [];
    const need = (id, ok, text) => {
      const f = $(id); $('e' + id.slice(1)).textContent = ok ? '' : text;
      if (ok) f.removeAttribute('aria-invalid'); else { f.setAttribute('aria-invalid', 'true'); wrong.push(f); }
    };
    need('w1', v('w1'), 'Please add your first name.');
    need('w4', v('w4'), 'Please add your trade, like roofing or plumbing.');
    need('w2', /^\S+@\S+\.\S+$/.test(v('w2')), 'Please add your email, like name@example.com.');
    need('w9', ready.hidden || $('w9').checked, 'Please tick the box to request an onboarding call.');
    msg.textContent = '';
    if (wrong.length) { wrong[0].focus(); return; }
    send.disabled = true; label('Sending'); msg.textContent = '';
    try {
      const r = await fetch('/api/business-lab', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
        firstName: v('w1'), email: v('w2'), company: v('w3'), want: pick.value, trade: v('w4'), phone: v('w7'), question: v('w5'), hp: v('w6'), consent: $('agree').textContent, from: via || from }) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error('not sent');
      form.className = 'done';
      form.innerHTML = '<button class="x" type="button" aria-label="Close">&times;</button><div class="ok"><svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true"><path d="m7 17 6 6 12-14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></div><h2 id="oh" tabindex="-1">We have your request</h2><p>Check your email for the next step. Until then, come hang out in our Facebook community.</p><a class="btn blue" href="https://www.facebook.com/groups/1577916047013189/" target="_blank" rel="noopener">Join the community</a>';
      form.querySelector('h2').focus();
      try { window.fbq && window.fbq('track', 'Lead', { content_name: 'DRC Business Lab' }); } catch {}
    } catch {
      msg.textContent = 'That did not send. Please try again, or call (940) 240-8882.';
      send.disabled = false; label('Send');
    }
  });

  // The workshop levels on a phone: arrows do the same as a swipe. They stay focusable at the ends, only dimmed.
  const levels = $('levels'), prev = $('prev'), next = $('next');
  const ends = () => {
    const x = levels.scrollLeft, max = levels.scrollWidth - levels.clientWidth;
    prev.setAttribute('aria-disabled', x < 8); next.setAttribute('aria-disabled', x > max - 8);
  };
  const step = d => levels.scrollBy({ left: d * (levels.children[1].offsetLeft - levels.children[0].offsetLeft), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  prev.addEventListener('click', () => step(-1)); next.addEventListener('click', () => step(1));
  levels.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends();

  // The phone: plays the conversation while it is on screen, holds on the finished chat, then starts over.
  const phone = $('phone'), hold = $('hold');
  if (phone && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ms = [...phone.querySelectorAll('.m')], read = [4200, 900, 4200, 2200, 3400, 5200];
    let seen = false, held = false, on = false;
    // Waits only count while the phone is on screen and not paused.
    const wait = async t => { while (t > 0) { await new Promise(r => setTimeout(r, 100)); if (seen && !held) t -= 100; } };
    const play = async () => {
      for (;;) {
        ms.forEach(m => m.classList.add('off'));
        await wait(700);
        for (const [i, m] of ms.entries()) {
          if (m.querySelector('.dots')) { m.classList.add('typing'); await wait(m.classList.contains('out') ? 1500 : 1000); m.classList.remove('typing'); }
          m.classList.remove('off');
          await wait(read[i]);
        }
      }
    };
    hold.hidden = false;
    hold.addEventListener('click', () => {
      held = !held;
      hold.setAttribute('aria-label', held ? 'Play the conversation' : 'Pause the conversation');
      hold.querySelector('path').setAttribute('d', held ? 'M7 4l13 8-13 8z' : 'M6 4h4v16H6zm8 0h4v16h-4z');
    });
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !on) { on = true; play(); } }, { threshold: .35 }).observe(phone);
  }
})();
