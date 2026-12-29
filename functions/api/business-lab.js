// Free workshop sign-ups from /business-lab. Emails the office each sign-up (that is
// the record of who signed up), then sends the contractor a confirmation.
// Uses the same Resend env vars as the other forms.
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const json = (b, status = 200) => new Response(JSON.stringify(b), { status, headers: { 'Content-Type': 'application/json' } });
const send = (env, body) => fetch('https://api.resend.com/emails', {
  method: 'POST', headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ from: env.FROM_EMAIL, ...body }),
});

export async function onRequestPost({ request, env }) {
  let d; try { d = await request.json(); } catch { return json({ error: 'Bad request' }, 400); }
  const v = (k, n = 160) => String(d?.[k] ?? '').trim().slice(0, n);
  const one = (k, n) => v(k, n).replace(/\s+/g, ' ');
  // Hidden field: only bots fill it. Look successful, send nothing.
  if (v('hp')) return json({ success: true });

  const name = one('firstName', 80), email = v('email');
  if (!name || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return json({ error: 'Name and email needed' }, 400);

  const rows = [['Name', name], ['Email', email], ['Phone', one('phone', 40)], ['Business', one('company', 120)], ['Trade', one('trade', 80)], ['Hardest part', v('question', 1000)]]
    .filter(([, x]) => x).map(([k, x]) => `<p><strong>${k}:</strong> ${esc(x).replace(/\n/g, '<br>')}</p>`).join('');
  try {
    const r = await send(env, { to: env.TO_EMAIL, reply_to: email, subject: `DRC Business Lab sign-up: ${name}`, html: `<h2>Free workshop sign-up</h2>${rows}` });
    if (!r.ok) return json({ error: 'Could not send' }, 502);
  } catch { return json({ error: 'Could not send' }, 502); }

  // The seat is already recorded, so a failed confirmation must not fail the form.
  try {
    await send(env, { to: email, reply_to: 'claudia@drcmaintenance.com', subject: 'Your free workshop seat is saved',
      html: `<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#0E2240;max-width:560px">
        <p>Hi ${esc(name)},</p>
        <p>Thank you for signing up. Your seat is saved for our free DRC Business Lab workshop, <strong>Never miss a lead again</strong>.</p>
        <p>We will email you the date, the time and your link to join. Bring your phone, because we will build everything together.</p>
        <p>While you wait, come say hello in our <a href="https://www.facebook.com/groups/1577916047013189/">free Facebook group for contractors</a>.</p>
        <p>Warmly,<br>Claudia<br>DRC Business Lab, by Dedicated Resource Center</p>
        <p style="font-size:13px;color:#5b6575">Don't want workshop emails? Reply and tell us, and we will take you off the list.</p></div>` });
  } catch {}
  return json({ success: true });
}
