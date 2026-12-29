// Builds the DRC Business Lab store (/business-lab) and its Library of Resources
// (/business-lab/<chapter>). Run: node scripts/business-lab.mjs
// Chapter text lives in business-lab-chapters.mjs. A price of null shows "Ask for a quote", and a
// {gap} is left out of the page. Add --draft to see each one as a yellow note instead.
import { writeFileSync, mkdirSync } from 'node:fs';
import { CHAPTERS } from './business-lab-chapters.mjs';

const DRAFT = process.argv.includes('--draft');
const SITE = 'https://drcmaintenance.com';
const GROUP = 'https://www.facebook.com/groups/1577916047013189/';
const fb = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/></svg>';

const SHOP = [
  { want: 'Group workshop', tag: 'Live workshop', name: 'Never miss a lead again', price: '$49', per: 'a seat', btn: 'Get on the list', big: true,
    blurb: 'You are on a roof. The phone rings. You miss it. In one hour, live, we fix what happens next, and you hang up with it working.',
    inc: ['A missed-call text, ready on your phone', 'Three follow-ups for the quotes that go quiet', 'An AI helper that drafts replies the way you talk', 'A private replay sent to your email'] },
  { want: 'One-on-one coaching', tag: 'One-on-one', name: 'Build it with me', price: null, btn: 'Ask about coaching',
    blurb: 'Your business on the screen, not an example. You do the work, we sit next to you and show you how.',
    inc: ['Private calls about your jobs and your tools', 'A next step to finish after each one'] },
  { want: 'One-off service', tag: 'One-time project', name: 'Get a better website', price: null, btn: 'Start my project',
    blurb: 'Need one thing done? We build it, hand it over, and you get back to work.',
    inc: ['Your real photos, services and towns', 'Built to turn a visitor into a call'] },
  { want: 'Full build-out', tag: 'Done for you', name: 'The full build-out', price: null, btn: 'Request an onboarding call',
    blurb: 'We learn how you run jobs, build the whole system around it, and train your people to run it.',
    inc: ['Leads, jobs, follow-ups and reminders in one place', 'Helpers on a schedule, with your rules'],
    note: 'This one is a real investment of money and time. Book the call when you are ready to move.' },
];

// The 60-minute outline from the first-workshop document: minutes, length in minutes, what happens, what they keep.
const HOUR = [
  ['First 15 minutes', 15, ['Find the leak', 'Where jobs get away: missed calls, slow replies, quotes nobody follows up on.'], 'A count of the calls you missed last week'],
  ['Next 10', 10, ['Fix the missed call', 'We write the text that goes out when you can\'t pick up.'], 'A missed-call text saved on your phone'],
  ['Next 13', 13, ['Build your AI helper', 'Teach it your trade, your town and how you talk. Try it on a real message.'], 'A helper that drafts your replies'],
  ['Next 14', 14, ['Chase the money', 'Write the follow-ups for day 1, day 3 and day 7, and put every open lead in one list.'], 'Three messages and a working lead list'],
  ['Last 8', 8, ['Your next move', 'Questions, then what to take off your plate next.'], 'One clear next step'],
];

// The ads roadmap. True steps, in order, without our own setup. The last line of some steps
// offers to do that part, worded a new way each time.
const ADS = [
  ['Know your numbers', 'What is a job worth to you? What is left after materials and labor? How much can you spend to land one? Without those three, you can\'t tell a good ad from an expensive one.'],
  ['Learn your market', 'Who is buying, in which zip codes, in which season, and what finally makes them call. A roof leak and a kitchen remodel are two different buyers, so they need two different ads.'],
  ['Study who you\'re up against', 'Facebook and Instagram ads sit in a public library anyone can search. Look at what your competitors offer, how long each ad has been up, and what nobody is saying. AI can sort the pile. Then the pile changes, and you do it again.', 'Not your idea of a Saturday? We can do this homework for you.'],
  ['Connect AI to your ad account', 'This is where the MCP comes in: the cord between your AI and your ad account. First you need the business page, the ad account, billing, tracking and the right permissions, all talking to each other. Then you write the rules for what AI can touch, because it is your card on file.', 'If that paragraph made you tired, hand us this part.'],
  ['Make the creative', 'The creative is what people see: the photo, the video, the first line. One ad is a guess, so you make several, each with its own angle. AI can draft and cut versions fast. Your real jobs and your real face are what make people believe it.'],
  ['Launch it, and be ready', 'Pick the goal, the area and the daily budget. Decide what they fill out, where it lands and who calls back. An ad that brings a lead nobody answers is money in the dumpster.', 'We can set this up so every lead has somewhere to go.'],
  ['Read it, cut it, feed it', 'Look past the likes. What did each lead cost, and which ones turned into jobs? Give an ad enough time to show you something, turn off the weak ones, and put the money behind what works. People get tired of seeing the same ad, so you go back to step 5.'],
];

// Product pictures. Drawn, so nothing shows a real customer or a real job.
const ART = {
  'Group workshop': `<div class="art a1"><div class="phone"><small>Missed call</small><b>New customer</b><span class="bub">Sorry I missed you, I'm on a job. What do you need done?</span><span class="bub in">Fence is down. Can you come look?</span></div><div class="tick"><small>Live online</small><b>Never miss a lead again</b><span>60 minutes</span><i>Admit one</i></div></div>`,
  'One-on-one coaching': `<div class="art a2"><svg viewBox="0 0 400 260" aria-hidden="true"><rect x="62" y="34" width="276" height="176" rx="12" fill="#17181a"/><rect x="74" y="46" width="252" height="152" rx="4" fill="#f3efe7"/><rect x="74" y="46" width="126" height="152" fill="#ff5a1f"/><circle cx="137" cy="112" r="25" fill="#f0c5a2"/><path d="M109 106a28 26 0 0 1 56 0l12 3v5h-68z" fill="#17181a"/><path d="M90 198c2-36 20-54 47-54s45 18 47 54z" fill="#12402a"/><circle cx="263" cy="112" r="25" fill="#c98d63"/><path d="M236 118c-6-44 60-46 54 0 6 18 4 30-4 34-2-20-4-34-8-46-10 8-26 10-36 8-2 16-2 28-4 38-8-6-6-22-2-34z" fill="#3a2418"/><path d="M216 198c2-36 20-54 47-54s45 18 47 54z" fill="#fff"/><path d="M36 210h328l-14 18H50z" fill="#c9c3b6"/></svg></div>`,
  'One-off service': `<div class="art a3"><div class="win"><div class="bar"><i></i><i></i><i></i><span>yourcompany.com</span></div><div class="pic"><svg viewBox="0 0 220 120" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"><path fill="#9fc6dc" d="M0 0h220v120H0z"/><path fill="#dbe9ef" d="M0 86q60-30 120-8t100-10v52H0z"/><path fill="#f3efe7" d="M112 66h92v54h-92z"/><path fill="#17181a" d="m100 68 58-42 58 42z"/><path fill="#ff5a1f" d="M148 86h20v34h-20z"/><path fill="#12402a" d="M120 82h18v18h-18zm58 0h18v18h-18z"/></svg><b>Roofs done right.</b><em>Get a quote</em></div><div class="tiles"><i></i><i></i><i></i></div></div></div>`,
  'Full build-out': `<div class="art a4"><div class="dash"><b>Today</b><p><i class="ok"></i>New lead answered <span>7:02</span></p><p><i class="ok"></i>Crew confirmed for 9:00 <span>7:15</span></p><p><i class="ok"></i>Quote follow-up sent <span>8:00</span></p><p><i class="hot"></i>Needs you: a price</p></div><div class="cal"><b>Fri</b><span>3 jobs to invoice</span></div></div>`,
};

const G = '#12402a', K = '#17181a', B = '#f3efe7', O = '#ff5a1f';
const ICON = {
  chat: [G, `<path d="M26 34h108a12 12 0 0 1 12 12v50a12 12 0 0 1-12 12H74l-26 24v-24H26a12 12 0 0 1-12-12V46a12 12 0 0 1 12-12z" fill="${B}"/><path d="M38 60h78M38 80h50" stroke="${G}" stroke-width="9" stroke-linecap="round"/><circle cx="130" cy="112" r="24" fill="${O}"/><path d="M119 112h22m-9-9 9 9-9 9" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`],
  words: [O, `<rect x="22" y="22" width="84" height="52" rx="8" fill="${K}"/><rect x="58" y="60" width="84" height="46" rx="8" fill="${B}"/><rect x="30" y="94" width="74" height="42" rx="8" fill="${G}"/><g font-family="Archivo,Arial,sans-serif" font-weight="800" font-size="25"><text x="38" y="57" fill="#fff">LLM</text><text x="71" y="92" fill="${K}">MCP</text><text x="46" y="124" fill="#fff">API</text></g>`],
  file: [B, `<path d="M24 44h44l12 14h56v78H24z" fill="${G}"/><path d="M44 26h72v90H44z" fill="#fff" stroke="${K}" stroke-width="5"/><path d="M58 48h44M58 64h44M58 80h28" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M18 74h124l-12 64H30z" fill="${O}"/>`],
  board: [K, `<rect x="16" y="26" width="128" height="108" rx="8" fill="${B}"/><path d="M16 50h128" stroke="${K}" stroke-width="5"/><rect x="26" y="60" width="32" height="26" rx="4" fill="${O}"/><rect x="26" y="92" width="32" height="18" rx="4" fill="${G}"/><rect x="64" y="60" width="32" height="18" rx="4" fill="${G}"/><rect x="102" y="60" width="32" height="18" rx="4" fill="${G}"/><rect x="102" y="84" width="32" height="18" rx="4" fill="${G}"/><rect x="102" y="108" width="32" height="18" rx="4" fill="${G}"/>`],
  keys: [G, `<circle cx="58" cy="52" r="30" fill="none" stroke="${O}" stroke-width="13"/><path d="m79 73 52 52m-22-22 13-13m2 28 12-12" stroke="${O}" stroke-width="13" stroke-linecap="round"/><path d="M50 82 38 134m4-16 14 3" stroke="${B}" stroke-width="11" stroke-linecap="round"/>`],
  clock: [B, `<circle cx="80" cy="84" r="52" fill="${K}"/><circle cx="80" cy="84" r="40" fill="#fff"/><path d="M80 58v27l18 12" stroke="${O}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 44 46 22M136 44l-22-22" stroke="${G}" stroke-width="14" stroke-linecap="round"/>`],
  crew: [O, `<g fill="${K}"><circle cx="38" cy="78" r="15"/><path d="M12 134c0-24 10-36 26-36s26 12 26 36z"/><circle cx="122" cy="78" r="15"/><path d="M96 134c0-24 10-36 26-36s26 12 26 36z"/></g><circle cx="80" cy="62" r="19" fill="${B}"/><path d="M46 134c0-32 12-48 34-48s34 16 34 48z" fill="${B}"/><path d="M56 58a24 23 0 0 1 48 0h7v7H49v-7z" fill="${G}"/>`],
  door: [K, `<path d="M14 72 80 20l66 52v66H14z" fill="${B}"/><rect x="58" y="76" width="44" height="62" fill="${O}"/><circle cx="92" cy="108" r="4.5" fill="${K}"/><rect x="26" y="80" width="22" height="22" fill="${G}"/><rect x="112" y="80" width="22" height="22" fill="${G}"/>`],
};
const cover = c => `<span class="cov" style="background:${ICON[c.cover][0]}"><svg viewBox="0 0 160 160" aria-hidden="true">${ICON[c.cover][1]}</svg></span>`;

const head = (path, title, desc, extra = '') => `<!DOCTYPE html>
<!-- Built by scripts/business-lab.mjs. Edit that file, not this one. -->
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="DRC Business Lab">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}/img/site/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="/img/drc-logo.png">
<link rel="stylesheet" href="/css/business-lab.css">
<script type="module">import { initTracking } from '/tracking.js'; initTracking();</script>${extra}
</head>
<body>
<nav aria-label="Main"><div class="w">
  <a class="mark" href="/business-lab"><img src="/img/site/logo.webp" width="66" height="44" alt="DRC"><span>Business Lab</span></a>
  <ul><li><a href="/business-lab#shop">Shop</a></li><li><a href="/business-lab#workshop">Workshop</a></li><li><a href="/business-lab#library">Library</a></li><li><a href="/business-lab#ads">Ads</a></li><li><a href="${GROUP}" target="_blank" rel="noopener">Community</a></li></ul>
</div></nav>
`;
const foot = `<footer><div class="w"><div><b>DRC Business Lab</b><p>By Dedicated Resource Center LLC, the family-owned company behind <a href="/">DRC Maintenance</a>.</p></div>
<div><p><a href="mailto:claudia@drcmaintenance.com">claudia@drcmaintenance.com</a><br><a href="tel:+19402408882">(940) 240-8882</a></p></div>
<div><p><a href="${GROUP}" target="_blank" rel="noopener">Facebook community</a><br><a href="/privacy">Privacy policy</a><br><a href="/terms">Terms of service</a></p></div></div></footer>
`;
const price = p => p.price ? `<p class="price">${p.price} <small>${p.per}</small></p>` : DRAFT ? '<p class="price"><mark>Price to be set</mark></p>' : '<p class="price ask1">Ask for a quote</p>';

const store = head('/business-lab', 'DRC Business Lab: AI and Systems for Contractors', 'Workshops, coaching, websites and full system builds for contractors, plus a free library on how we built our own company with AI.')
+ `<main>
<header class="hero"><div class="w">
  <div class="say"><h1>Take work off your plate.</h1>
  <p>Not more apps. Not more typing into your phone. Real systems for contractors, from a company that runs jobs every day and built its own.</p>
  <p class="acts"><a class="btn" href="#shop">Shop</a><a class="btn line" href="#library">Read the library free</a></p></div>
  <aside class="fb" id="community" aria-labelledby="fbh">
    <img src="/img/site/lab-community.webp" width="1200" height="563" alt="AI for Contractors and Trades. Practical AI for busy trades. Get your life back. A contractor at dinner with family, and a crew working on a house.">
    <div><h2 id="fbh">This is our Facebook community.</h2>
    <p id="fbp">Not in it yet? Come join us for free tips and weekly conversations, and stay on top of AI in our industry.</p>
    <a class="btn blue" id="fba" href="${GROUP}" target="_blank" rel="noopener">${fb}Join the community</a></div>
  </aside>
</div></header>

<section id="shop"><div class="w"><div class="top"><h2>Pick your speed</h2><p>Learn it in a group. Learn it one-on-one. Or hand it to us.</p></div>
<div class="shop">${SHOP.map(p => `<article class="item${p.big ? ' big' : ''}">${ART[p.want]}<div class="info"><p class="tag">${p.tag}</p><h3>${p.name}</h3><p>${p.blurb}</p><ul>${p.inc.map(i => `<li>${i}</li>`).join('')}</ul>${p.note ? `<p class="note">${p.note}</p>` : ''}<div class="buy">${price(p)}<button class="btn" type="button" data-pick="${p.want}" data-name="${p.name}">${p.btn}</button></div></div></article>`).join('\n')}</div></div></section>

<section class="run" id="workshop"><div class="w"><div class="top"><h2>How a workshop runs</h2><p>One hour, live online. You don't take notes. You build it on the call, on your own phone, with us.</p></div>
<ol class="hour">${HOUR.map(([t, , d, get]) => `<li><span>${t}</span><h3>${d[0]}</h3><p>${d[1]}</p><p class="get"><b>You finish with</b>${get}</p></li>`).join('')}</ol>
<p class="acts"><button class="btn" type="button" data-pick="Group workshop">Get on the list</button></p></div></section>

<section class="lib" id="library"><div class="w"><div class="top"><h2>The Library of Resources</h2><p>How we built DRC with AI, chapter by chapter, starting from the chat box. It is free. Most people will read it and do nothing. Be the one who does something.</p></div>
<ol class="shelf">${CHAPTERS.map((c, i) => `<li><a href="/business-lab/${c.slug}">${cover(c)}<span class="n">Chapter ${i + 1}</span><b>${c.title}</b><span class="bl">${c.blurb}</span></a></li>`).join('\n')}</ol></div></section>

<section class="ads" id="ads"><div class="w"><div class="why"><h2>Ads are how strangers find you</h2>
<p>Word of mouth is great until it goes quiet. Ads put your name in front of people who have never heard of you, in the towns you want to work, in the weeks you need the work. If you want to grow past who you know, they belong in the plan.</p>
<p>AI changes how fast you can move. It can research your market, draft the ads, make versions and read the numbers every morning. It still needs somebody who knows what to ask for and when to say no.</p>
<div class="hand"><h3>Rather be on the job?</h3><p>Here is the road. You can drive it, or we can.</p><button class="btn" type="button" data-pick="Ads">Have us handle my ads</button></div></div>
<div><h3 class="rh">The roadmap</h3><ol class="road">${ADS.map(([t, d, us]) => `<li><h4>${t}</h4><p>${d}</p>${us ? `<p class="us">${us}</p>` : ''}</li>`).join('')}</ol>
<p class="loop">That is one round. Good ads are this, over and over, while you still have jobs to run. You can learn it. Or keep your weekends, and let us do it.</p><button class="btn endb" type="button" data-pick="Ads">Have us handle my ads</button></div></div></section>

<section class="scale" id="scale"><div class="w"><div><h2>Then we help you scale</h2><p>The workshop fixes one leak. When you are ready to grow, you pick how much of it you want to carry.</p>
<ol><li><b>Learn it</b>Take the workshop, use the library, and run it yourself.</li><li><b>Build it</b>We set up your whole system and train your people to run it.</li><li><b>Hand it over</b>We run your back office, and you run the jobs.</li></ol></div>
<div class="office"><p class="tag">Back office for contractors</p><h3>You do the work. We do everything around it.</h3><ul><li>New leads answered and followed up</li><li>Estimates and visits on the calendar</li><li>Finished jobs invoiced, not forgotten</li><li>Reviews asked for and your Google listing kept fresh</li><li>Outreach to property managers and businesses near you</li></ul><p>Your company, your name, your customers.</p><button class="btn" type="button" data-pick="Back office">Ask about back office</button></div></div></section>

<section class="letter"><div class="w"><img src="/img/site/hero.webp" width="1000" height="435" alt="DRC Maintenance truck parked in front of an apartment community">
<div><h2>We're not coders. We're business owners.</h2>
<p>These are not ordinary times. Regular people running regular businesses have been handed an extraordinary chance to grow fast, before everything changes again.</p>
<p>So learn the words, but don't get caught up in them. Take action and learn along the way. If all you do is talk to your phone, it feels like progress and it is really just more work on your plate.</p>
<p>Take work off your plate. Put tasks on a schedule. Build agents. Get a better website. Do more outreach. Move at the speed of light, and stay special while you do it. Keep your human touch, and go meet the real people in your area who want work done.</p>
<p class="sig">Ariana<small>President of Business Operations, DRC</small></p></div></div></section>

<section class="ask"><div class="w"><h2>Before you buy</h2><div class="qa">
<div><h3>When is the workshop, and do I pay today?</h3><p>Nothing is due today. Get on the list, and when the first date is set we email it to you with a secure Square payment link. The seat is yours once you pay.</p></div>
<div><h3>What if I can't make it live?</h3><p>Everyone who pays gets a private replay by email. Watch it when you're off the clock.</p></div>
<div><h3>I'm bad with computers. Is this for me?</h3><p>If you can send a text, you can start. We talk in jobsite English.</p></div>
<div><h3>Can I just do this myself?</h3><p>Yes, and we want you to. That is why the library is free. When you would rather have it done, we're here.</p></div></div></div></section>
</main>
<dialog id="order" aria-labelledby="oh"><form id="wf" novalidate><button class="x" type="button" aria-label="Close">&times;</button>
<h2 id="oh">Get on the list</h2><p id="on"></p><div class="f">
<div class="full"><label for="w8">I want</label><select id="w8">${SHOP.map(p => `<option value="${p.want}">${p.tag}: ${p.name}</option>`).join('')}<option value="Back office">Back office: run it for me</option><option value="Ads">Ads: run them for me</option></select></div>
<div><label for="w1">First name</label><input id="w1" autocomplete="given-name" maxlength="80" required></div>
<div><label for="w4">Trade</label><input id="w4" maxlength="80" required></div>
<div class="full"><label for="w2">Email</label><input id="w2" type="email" autocomplete="email" maxlength="160" required></div>
<div><label for="w7">Phone (optional)</label><input id="w7" type="tel" autocomplete="tel" maxlength="40"></div>
<div><label for="w3">Business (optional)</label><input id="w3" autocomplete="organization" maxlength="120"></div>
<div class="full"><label for="w5">Biggest headache right now (optional)</label><textarea id="w5" maxlength="1000"></textarea></div>
<div class="full" id="ready" hidden><label class="chk"><input type="checkbox" id="w9"> I understand this is an investment and I am ready to move forward.</label></div>
<div hidden><label for="w6">Leave this empty</label><input id="w6" tabindex="-1" autocomplete="off"></div></div>
<p id="msg" role="status"></p><button class="btn" type="submit">Send</button>
<p class="fine">By sending this you agree to get emails from DRC Business Lab about your request and future workshops. You can ask us to stop at any time. See our <a href="/privacy">privacy policy</a>.</p></form></dialog>
` + foot + '<script src="/business-lab.js" defer></script>\n</body>\n</html>\n';
writeFileSync('business-lab.html', store);

const block = b => typeof b === 'string' ? `<p>${b}</p>` : b.h ? `<h2>${b.h}</h2>` : b.q ? `<p class="q">${b.q}</p>`
  : b.list ? `<ul>${b.list.map(x => `<li>${x}</li>`).join('')}</ul>` : b.story ? `<div class="story"><b>How we did it</b><p>${b.story}</p></div>`
  : b.gap ? (DRAFT ? `<p class="gap"><mark>${b.gap}</mark></p>` : '')
  : `<dl>${b.terms.map(([w, pic, plain]) => `<div><dt>${w}</dt><dd><b>${pic}</b>${plain}</dd></div>`).join('')}</dl>`;
mkdirSync('business-lab', { recursive: true });
CHAPTERS.forEach((c, i) => {
  const next = CHAPTERS[i + 1];
  writeFileSync(`business-lab/${c.slug}.html`, head(`/business-lab/${c.slug}`, `${c.title} | DRC Business Lab`, c.blurb.replace(/"/g, '&quot;'))
  + `<main><header class="chap" style="background:${ICON[c.cover][0]};color:${[B, O].includes(ICON[c.cover][0]) ? K : '#fff'}"><div class="w"><div><p>Chapter ${i + 1} of ${CHAPTERS.length}</p><h1>${c.title}</h1><p>${c.blurb}</p></div>${cover(c)}</div></header>
<div class="w read"><article>${c.body.map(block).join('\n')}
<section class="act"><h2>Do this today</h2><ol>${c.act.map(a => `<li>${a}</li>`).join('')}</ol></section>
${next ? `<a class="next" href="/business-lab/${next.slug}">${cover(next)}<span>Next chapter<b>${next.title}</b></span></a>` : `<a class="next" href="/business-lab#shop"><span>You read the whole thing<b>Now go build it. Pick your speed.</b></span></a>`}</article>
<aside><b>The Library</b><ol>${CHAPTERS.map((x, j) => `<li><a href="/business-lab/${x.slug}"${j === i ? ' aria-current="page"' : ''}>${x.title}</a></li>`).join('')}</ol>
<div class="nudge"><b>Rather do it with us?</b><p>Join the live workshop, or have us build it for you.</p><a class="btn" href="/business-lab#shop">Shop</a></div></aside></div></main>
` + foot + '</body>\n</html>\n');
});
const gaps = CHAPTERS.flatMap(c => c.body.filter(b => b.gap)).length, blanks = SHOP.filter(p => !p.price).length;
console.log(`Built the store and ${CHAPTERS.length} chapters. ${DRAFT ? 'Shown in yellow' : 'Not shown'}: ${blanks} prices and ${gaps} story details still to fill.`);
