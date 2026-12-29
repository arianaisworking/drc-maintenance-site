import { sendLabLeadToDashboard } from '../lib/dashboard.js';
import { CONSENT, CONSENT_FORM } from '../lib/consent.js';

// Requests from /business-lab. Puts each one on the Business Lab lead list in DRC Dash, emails
// the office, then sends the contractor a confirmation. No payment is taken here.
// Uses the same Resend env vars as the other forms.
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const json = (b, status = 200) => new Response(JSON.stringify(b), { status, headers: { 'Content-Type': 'application/json' } });
// What each choice on the page is told to expect next.
const WANTS = {
  'Group workshop': 'You are on the list for our first live workshop, <strong>Never miss a lead again</strong>. The first class is Saturday, January 16, 9:00 to 10:30 AM Central, live online. We will email you a secure Square payment link. Your seat is saved once you pay, and nothing is due today.',
  'Intermediate workshop': 'You are on the list for our <strong>Intermediate</strong> workshop. We will email you the date and the price when they are set, and nothing is due today.',
  'Advanced workshop': 'You are on the list for our <strong>Advanced</strong> workshop. We will email you the date and the price when they are set, and nothing is due today.',
  'One-on-one coaching': 'You asked about one-on-one coaching. We will email you with the details and times to talk.',
  'One-off service': 'You asked us to take care of one project for you. We will email you with a few questions so we understand what you need.',
  'Ads': 'You asked about having us handle your ads. We will email you with times to talk.',
  'Back office': 'You asked about having us run your back office. We will email you with times to talk.',
  'Full build-out': 'You asked for an onboarding call for a full build-out. We will email you with times to talk.',
};
// Where they came from. The page sends a short code; anything else counts as Website.
const FROM = { group: 'Facebook group', facebook: 'Facebook', reel: 'Reel', google: 'Google', email: 'Email', banner: 'Website banner' };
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

  const want = WANTS[v('want')] ? v('want') : 'Group workshop';
  const source = Object.hasOwn(FROM, v('from', 20)) ? FROM[v('from', 20)] : 'Website';
  // Only count the agreement when the page really showed today's wording (an old open tab may not have).
  const agreed = v('consent', 400) === CONSENT;
  const missed = await sendLabLeadToDashboard(env, { name, email, phone: one('phone', 40), business: one('company', 120), trade: one('trade', 80), headache: v('question', 1000), wants: want, source, ...(agreed ? { consent: CONSENT, form: CONSENT_FORM } : {}) });
  const rows = [['Wants', want], ['Came from', source], ['Lead list', missed ? `NOT added (${missed}). Please add this person by hand in Dash, Business Lab leads` : 'Added to Business Lab leads in Dash'], ['Name', name], ['Email', email], ['Phone', one('phone', 40)], ['Business', one('company', 120)], ['Trade', one('trade', 80)], ['Needs help with', v('question', 1000)], ['OK to send newsletters', agreed ? `Yes, on ${new Date().toLocaleString('en-US', { timeZone: 'America/Chicago', dateStyle: 'long', timeStyle: 'short' })} Central, ${CONSENT_FORM}. The words they saw: ${CONSENT}` : 'No. The page did not show them the wording, so do not add them']]
    .filter(([, x]) => x).map(([k, x]) => `<p><strong>${k}:</strong> ${esc(x).replace(/\n/g, '<br>')}</p>`).join('');
  try {
    const r = await send(env, { to: env.TO_EMAIL, reply_to: email, subject: `DRC Business Lab: ${want}, ${name}`, html: `<h2>DRC Business Lab request</h2>${rows}` });
    if (!r.ok) return json({ error: 'Could not send' }, 502);
  } catch { return json({ error: 'Could not send' }, 502); }

  // The office already has the request, so a failed confirmation must not fail the form.
  try {
    await send(env, { to: email, reply_to: 'ariana@drcmaintenance.com', subject: 'We have your DRC Business Lab request',
      html: `<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#0E2240;max-width:560px">
        <p>Hi ${esc(name)},</p>
        <p>Thank you for reaching out. ${WANTS[want]}</p>
        <p>While you wait, come join our <a href="https://www.facebook.com/groups/1577916047013189/">Facebook community</a> for free tips and weekly conversations, or start <a href="https://drcmaintenance.com/business-lab#library">the library</a>.</p>
        <p>Warmly,<br>DRC Business Lab, by Dedicated Resource Center</p>
        <p style="font-size:13px;color:#5b6575">Don't want emails like this? Reply and tell us, and we will take you off the list.</p></div>` });
  } catch {}
  return json({ success: true });
}
