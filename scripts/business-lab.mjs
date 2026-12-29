import { readFileSync } from 'node:fs';
// Builds the DRC Business Lab store (/business-lab) and its Library of Resources
// (/business-lab/<chapter>). Run: node scripts/business-lab.mjs
// Chapter text lives in business-lab-chapters.mjs. A price of null shows "Ask for a quote", and a
// {gap} is left out of the page. Add --draft to see each one as a yellow note instead.
import { writeFileSync, mkdirSync } from 'node:fs';
import { CHAPTERS } from './business-lab-chapters.mjs';
import { CONSENT } from '../functions/lib/consent.js';
import { createHash } from 'node:crypto';
// Phones keep css and js for four hours, so a new version needs a new address.
const ver = f => createHash('sha1').update(readFileSync(new URL('../' + f, import.meta.url))).digest('hex').slice(0, 8);

const DRAFT = process.argv.includes('--draft');
const SITE = 'https://drcmaintenance.com';
const GROUP = 'https://www.facebook.com/groups/1577916047013189/';
const fb = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/></svg>';

// The first Beginner class. Ariana set it Dec 29. Change it here and it changes everywhere on the page.
const CLASS = { day: 'Saturday, January 16', time: '9:00 to 10:30 AM Central' };

const SHOP = [
  { want: 'Group workshop', tag: 'Live workshop, beginners welcome', name: 'Never miss a lead again', price: '$149', per: 'a seat', btn: 'Join the waiting list', big: true,
    blurb: 'You are on a roof and a new customer calls. Daniel, our AI receptionist, takes the call. Dave, our AI assistant, texts them back, and the visit gets booked. In 90 minutes, live, you start building that for your own business.',
    inc: ['How your business runs, written down so AI can follow it', 'An AI helper that writes back the way you talk', 'Three follow-ups for the quotes that go quiet', 'A private replay sent to your email'] },
  { want: 'One-on-one coaching', tag: 'One-on-one', name: 'Build it with me', price: 'Custom', per: 'pricing', btn: 'Ask about coaching',
    blurb: 'You watched the videos. You downloaded the app. It is still not set up. This time it is your business on the screen, and us right there with you while you build it.',
    inc: ['The leak that costs you the most, found and fixed first', 'Your own AI helper, taught your trade, your towns and how you talk', 'Every lead, quote and follow-up in one list you will really use', 'Something finished each time, and one clear next step', 'You know how to run it when we are done, so you don\'t need us to touch it'],
    note: 'No time? That is the reason to do it. We build on your real work, so the call gets work done.' },
  { want: 'One-off service', tag: 'One-time project', name: 'Get a better website', from: true, price: '$500', btn: 'Start my project',
    blurb: 'People look you up before they call. If your site is old, slow or missing, they call the next guy, and you never hear about it.',
    inc: ['Your real photos of your real jobs, not a model in a clean hard hat', 'The words written for you, so you never stare at a blank page', 'Built for a phone first, with tap to call and a quote form', 'Your services and towns spelled out, so Google knows what you do and where', 'Your name on it, and it is yours once it is paid for'],
    note: 'You send the photos. We do the rest. The final price depends on what you want on it: more pages, a blog, monthly maintenance.' },
  { want: 'Full build-out', tag: 'Done for you', name: 'The full build-out', price: 'Custom', per: 'pricing', btn: 'Request an onboarding call',
    blurb: 'You built the company. Now it runs you. We learn how you run jobs, build the whole system around it, and train your people to run it.',
    inc: ['Calls answered and customers texted back while you are on the job', 'Leads, jobs, follow-ups and reminders in one place', 'Helpers on a schedule, with your rules', 'Want us to run it too? We can assign an AI operator to your team for the day to day'],
    note: 'This is for owners who are done putting it off. It takes real money and real hours from you, and we show up the same way. Book the call when you are ready to move.' },
];

// Three workshop levels: name, the promise, what we do, price (null until Ariana sets one), what the button picks, a line about the class.
const LEVELS = [
  ['Beginner', 'Get AI working for you', ['Meet the tools, in plain English', 'Write down how your business runs', 'Ask for what you want and get it', 'Make AI sound like you, not like a robot'], '$149', 'Group workshop', 'Up to 10 seats. Join the waiting list.'],
  ['Intermediate', 'Own your system', ['Build a CRM that belongs to you', 'Get every lead and follow-up into it', 'Connect your website, email, phone and calendar', 'Know which parts you still do by hand'], null, 'Intermediate workshop', 'Up to 10 seats. Join the waiting list.'],
  ['Advanced', 'Stop being the one it waits on', ['Load in your business history', 'Build your own MCP and bots', 'Put Claude, ChatGPT and Muse to work together', 'Set what clients, vendors and your team can see', 'Get an assistant that makes decisions inside your rules'], null, 'Advanced workshop', 'Up to 10 seats. Join the waiting list.'],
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

// Product pictures: photos, plus our own website in a browser frame. No customer or job of theirs is shown.
const pic = (f, w, h, alt, pos = '') => `<div class="art"><img src="/img/site/${f}.webp" width="${w}" height="${h}" alt="${alt}"${pos ? ` style="object-position:${pos}"` : ''}></div>`;
// Our own phone system at work, playing by itself on a loop (business-lab.js). Finished as written here, so it
// also reads right with reduced motion on or no script. The customer and address are made up.
const say = (who, t) => `<p class="m ${who}"><span>${t}</span><i class="dots"><b></b><b></b><b></b></i></p>`;
const PHONE = `<div class="art chat"><img src="/img/site/team.webp" width="900" height="600" alt=""><div class="phone" id="phone" role="img" aria-label="DRC's AI phone system at work. Daniel took a call for you: Sam at 412 Oak Street has a fence down and wants it looked at this week. Dave texts Sam: Hi Sam, so sorry about your fence! Of course we can come look. Does tomorrow at 9:00 AM work? Sam: Yes please! The dogs are stuck inside. Dave: You are all set, Sam. We will text you on the way. Visit booked for tomorrow, 9:00 AM."><div aria-hidden="true">
<p class="st"><b>2:14</b><svg viewBox="0 0 62 14" width="62" height="14"><path fill="currentColor" d="M0 9h3v5H0zm5-3h3v8H5zm5-3h3v11h-3zm5-3h3v14h-3z"/><rect x="33" y="1" width="25" height="12" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="35.5" y="3.5" width="16" height="7" rx="1.5" fill="currentColor"/><path fill="currentColor" d="M59.5 5h2v4h-2z"/></svg></p>
<div class="log"><p class="m took"><span><b>Daniel took a call for you</b>Sam, new customer. Fence is down. 412 Oak Street. Wants it looked at this week.</span></p>
<p class="m now"><span>Dave is texting Sam</span></p>
${say('out', 'Hi Sam, so sorry about your fence! Of course we can come look. Does tomorrow at 9:00 AM work? Dave, DRC')}
${say('in', 'Yes please! The dogs are stuck inside.')}
${say('out', 'You are all set, Sam. We will text you on the way. Dave, DRC')}
<p class="m done"><span><b>Visit booked</b>Tomorrow, 9:00 AM</span></p></div></div></div>
<button class="hold" id="hold" type="button" aria-label="Pause the conversation" hidden><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M6 4h4v16H6zm8 0h4v16h-4z"/></svg></button></div>`;
const ART = {
  'Group workshop': PHONE,
  'One-on-one coaching': pic('../services/handyman', 1200, 800, 'Hands leveling a shelf with a drill ready').replace('.webp', '.jpg'),
  'One-off service': `<div class="art web"><div class="win"><div class="bar"><i></i><i></i><i></i><span>drcmaintenance.com</span></div><img src="/img/site/lab-website.webp" width="1200" height="760" alt="The DRC Maintenance website, which we built ourselves"></div></div>`,
  'Full build-out': pic('lab-crew', 896, 672, 'A crew on ladders and a work van outside a house'),
};

// Between the workshop and the other three: what staying the same costs.
const COST = `<div class="cost"><h3>Doing nothing has a price too.</h3><ul><li>The quote you never followed up on.</li><li>The Sunday you spent on invoices.</li><li>The customer who called the next guy.</li></ul><p>You are already paying for it. Put that money into fixing it.</p></div>
`;

const G = '#12402a', K = '#16211b', B = '#edf1ea', O = '#f0a56b';
// Chapter covers are set in type: every line is stretched to the same width, like a job-site sign.
const ICON = Object.fromEntries(Object.entries({
  chat: [G, B, 'STOP', 'JUST', 'ASKING'], words: [O, K, 'LLM', 'MCP', 'HUH?'], file: [B, G, 'GET IT', 'OUT OF', 'YOUR HEAD'], board: [K, O, 'ONE', 'LIST'],
  keys: [G, O, 'LET', 'IT IN'], clock: [B, K, '6 AM.', 'DONE.'], crew: [O, G, 'MORE', 'HANDS'], door: [K, B, 'KNOCK', 'KNOCK'],
}).map(([k, [bg, ink, ...lines]]) => {
  const fs = lines.map(l => Math.min(lines.length > 2 ? 55 : 80, 270 / l.length)), tall = fs.reduce((a, f) => a + f * .7, 0) + 9 * (lines.length - 1);
  let y = (160 - tall) / 2;
  return [k, [bg, `<g fill="${ink}" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800">${lines.map((l, i) => { y += fs[i] * .7 + (i ? 9 : 0); return `<text x="15" y="${y.toFixed(1)}" font-size="${fs[i].toFixed(1)}" textLength="130" lengthAdjust="spacingAndGlyphs">${l}</text>`; }).join('')}</g>`]];
}));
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
<meta property="og:image" content="${SITE}/img/site/lab-share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="/img/drc-logo.png">
<style>.skip{position:absolute;left:16px;top:0;z-index:99;padding:14px 22px;border-radius:0 0 12px 12px;background:#12402a;color:#fff;font:700 17px/1.4 system-ui,sans-serif;outline:3px solid #fff;outline-offset:-6px}.skip:not(:focus-visible){width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}</style>
<link rel="stylesheet" href="/css/business-lab.css?v=${ver('css/business-lab.css')}">
<script type="module">import { initTracking } from '/tracking.js'; initTracking();</script>${extra}
</head>
<body>
<a class="skip" href="#main">Skip to the content</a>
<nav aria-label="Main"><div class="w">
  <a class="mark" href="/business-lab"><img src="/img/site/logo.webp" width="66" height="44" alt="DRC"><span>Business Lab</span></a>
  <ul><li><a href="/business-lab#shop">Shop</a></li><li><a href="/business-lab#workshop">Workshop</a></li><li><a href="/business-lab#library">Library</a></li><li><a href="/business-lab#ads">Ads</a></li><li><a href="${GROUP}" target="_blank" rel="noopener">Community</a></li></ul>
</div></nav>
`;
const foot = `<footer><div class="w"><div><b>DRC Business Lab</b><p>By Dedicated Resource Center LLC, the family-owned company behind <a href="/">DRC Maintenance</a>.</p></div>
<div><p><a href="tel:+19402408882">(940) 240-8882</a></p></div>
<div><p><a href="${GROUP}" target="_blank" rel="noopener">Facebook community</a><br><a href="/privacy">Privacy policy</a><br><a href="/terms">Terms of service</a></p></div></div></footer>
`;
const price = p => p.price ? `<p class="price">${p.from ? '<small class="fr">Starts at</small>' : ''}${p.price}${p.per ? ` <small>${p.per}</small>` : ''}</p>` : DRAFT ? '<p class="price"><mark>Price to be set</mark></p>' : '<p class="price ask1">Ask for a quote</p>';

const store = head('/business-lab', 'DRC Business Lab: AI and Systems for Contractors', 'Workshops, coaching, websites and full system builds for contractors, plus a free library on how we built our own company with AI.')
+ `<main id="main" tabindex="-1">
<header class="hero"><div class="w">
  <div class="say"><h1 class="rise"><span><i>Take work</i></span> <span><i>off your plate.</i></span></h1>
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
<div class="shop">${SHOP.map(p => `${p.want === 'One-on-one coaching' ? COST : ''}<article class="item${p.big ? ' big' : ''}">${ART[p.want]}<div class="info"><p class="tag">${p.tag}</p><h3>${p.name}</h3><p>${p.blurb}</p><ul>${p.inc.map(i => `<li>${i}</li>`).join('')}</ul>${p.note ? `<p class="note">${p.note}</p>` : ''}${p.big ? `<p class="date">First class: ${CLASS.day}<small>${CLASS.time}, live online</small></p>` : ''}<div class="buy">${price(p)}<button class="btn" type="button" data-pick="${p.want}" data-name="${p.name}" aria-haspopup="dialog" aria-label="${p.btn}: ${p.name}">${p.btn}</button></div></div></article>`).join('\n')}</div></div></section>

<section class="home" aria-labelledby="hh"><div class="w"><img src="/img/site/lab-dinner.webp" width="1324" height="534" loading="lazy" alt="A contractor laughing with family over dinner in the backyard">
<div><h2 id="hh">Learn AI.<br>Be home for dinner.</h2><p>Three live workshops that take the calls, texts and paperwork off your plate, so your nights and weekends are yours again.</p><button class="btn" type="button" data-pick="Group workshop" data-from="banner" aria-haspopup="dialog">Join the waiting list</button></div></div></section>

<section class="run" id="workshop"><div class="w"><div class="top"><h2>Join our workshops</h2><div><p>See what AI can do for your business while the other contractors in town are still figuring it out.</p><p class="how">90 minutes. Live online. Hands-on. Beginners welcome.</p></div></div>
<div class="hint"><p>Swipe to see all three</p><button type="button" id="prev" aria-label="Previous workshop level"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M20 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button type="button" id="next" aria-label="Next workshop level"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
<ol class="levels" id="levels" aria-label="Workshop levels">${LEVELS.map(([n, t, does, cost, want, runs]) => `<li><div><h3>${n}</h3><p>${t}</p></div><ul>${does.map(x => `<li>${x}</li>`).join('')}</ul><div class="go">${n === 'Beginner' ? `<p class="date">${CLASS.day}<small>${CLASS.time}</small></p>` : ''}${cost ? `<p class="price">${cost} <small>a seat</small></p>` : ''}<button class="btn" type="button" data-pick="${want}" aria-haspopup="dialog" aria-label="Join the waiting list: ${n} workshop">Join the waiting list</button><p class="seats">${runs}</p></div></li>`).join('')}</ol>
<div class="bring"><h3>Before you come</h3><ul><li><b>Have an AI subscription.</b> We like Claude best for business. ChatGPT is great for visuals and for checking work. Muse is great for social media and personal tasks.</li><li><b>Know how your business runs.</b> How a job comes in, how it gets done, how you get paid. That matters more than any tool.</li></ul></div></div></section>

<section class="lib" id="library"><div class="w"><div class="top"><h2>The Library of Resources</h2><p>How we built DRC with AI, chapter by chapter, starting from the chat box. It is free. Most people will read it and do nothing. Be the one who does something.</p></div>
<ol class="shelf">${CHAPTERS.map((c, i) => `<li><a href="/business-lab/${c.slug}">${cover(c)}<span class="n">Chapter ${i + 1}</span><b>${c.title}</b><span class="bl">${c.blurb}</span></a></li>`).join('\n')}</ol></div></section>

<section class="ads" id="ads"><div class="w"><div class="why"><h2>Ads are how strangers find you</h2>
<p>Word of mouth is great until it goes quiet. Ads put your name in front of people who have never heard of you, in the towns you want to work, in the weeks you need the work. If you want to grow past who you know, they belong in the plan.</p>
<p>AI changes how fast you can move. It can research your market, draft the ads, make versions and read the numbers every morning. It still needs somebody who knows what to ask for and when to say no.</p>
<div class="hand"><h3>Rather be on the job?</h3><p>Here is the road. You can drive it, or we can.</p><button class="btn" type="button" data-pick="Ads" aria-haspopup="dialog">Have us handle my ads</button></div></div>
<div><h3 class="rh">The roadmap</h3><ol class="road">${ADS.map(([t, d, us]) => `<li><h4>${t}</h4><p>${d}</p>${us ? `<p class="us">${us}</p>` : ''}</li>`).join('')}</ol>
<p class="loop">That is one round. Good ads are this, over and over, while you still have jobs to run. You can learn it. Or keep your weekends, and let us do it.</p><button class="btn endb" type="button" data-pick="Ads" aria-haspopup="dialog">Have us handle my ads</button></div></div></section>

<section class="scale" id="scale"><div class="w"><div><h2>Then we help you scale</h2><p>The workshop fixes one leak. When you are ready to grow, you pick how much of it you want to carry.</p>
<ol><li><b>Learn it</b>Take the workshop, use the library, and run it yourself.</li><li><b>Build it</b>We set up your whole system and train your people to run it.</li><li><b>Hand it over</b>We assign an AI operator to your team to help run the day to day, and you run the jobs.</li></ol></div>
<div class="office"><p class="tag">Back office for contractors</p><h3>You do the work. We keep it moving.</h3><p class="op">Your AI operator is assigned to your team and runs the systems behind it:</p><ul><li>New leads answered and followed up</li><li>Estimates and visits on the calendar</li><li>Finished jobs flagged, so your invoice goes out on time</li><li>Reviews asked for and your Google listing kept fresh</li><li>Outreach to property managers and businesses near you</li></ul><p>Your company, your name, your customers, your money. You keep your own accounting and payments. We can connect your books to the system we build, and we recommend you stay in charge of them.</p><button class="btn" type="button" data-pick="Back office" aria-haspopup="dialog">Ask about back office</button></div></div></section>

<section class="letter"><div class="w"><img src="/img/site/hero.webp" width="1000" height="435" alt="DRC Maintenance truck parked in front of an apartment community">
<div><h2>We're not coders. We're business owners.</h2>
<p>These are not ordinary times. Regular people running regular businesses have been handed an extraordinary chance to grow fast, before everything changes again.</p>
<p>So learn the words, but don't get caught up in them. Take action and learn along the way. If all you do is talk to your phone, it feels like progress and it is really just more work on your plate.</p>
<p>Take work off your plate. Put tasks on a schedule. Build agents. Get a better website. Do more outreach. Move at the speed of light, and stay special while you do it. Keep your human touch, and go meet the real people in your area who want work done.</p>
<p class="sig">Ariana<small>President of Business Operations, DRC</small></p></div></div></section>

<section class="ask"><div class="w"><h2>Before you buy</h2><div class="qa">
<div><h3>When is the workshop, and do I pay today?</h3><p>The first Beginner class is ${CLASS.day}, ${CLASS.time}. Nothing is due today. Join the waiting list, and we email you a secure Square payment link. The seat is yours once you pay.</p></div>
<div><h3>What if I can't make it live?</h3><p>Everyone who pays gets a private replay by email. Watch it when you're off the clock.</p></div>
<div><h3>I'm bad with computers. Is this for me?</h3><p>If you can send a text, you can start. We talk in jobsite English.</p></div>
<div><h3>Can I just do this myself?</h3><p>Yes, and we want you to. That is why the library is free. When you would rather have it done, we're here.</p></div></div></div></section>
</main>
<dialog id="order" aria-labelledby="oh"><form id="wf" novalidate><button class="x" type="button" aria-label="Close">&times;</button>
<h2 id="oh">Join the waiting list</h2><p id="on"></p><p class="need">Please fill in every box that is not marked optional.</p><div class="f">
<div class="full"><label for="w8">I want</label><select id="w8">${SHOP.map(p => `<option value="${p.want}">${p.tag}: ${p.name}</option>`).join('')}<option value="Intermediate workshop">Live workshop: Intermediate</option><option value="Advanced workshop">Live workshop: Advanced</option><option value="Back office">Back office: run it for me</option><option value="Ads">Ads: run them for me</option></select></div>
<div><label for="w1">First name</label><input id="w1" autocomplete="given-name" maxlength="80" required aria-describedby="e1"><p class="er" id="e1"></p></div>
<div><label for="w4">Trade</label><input id="w4" maxlength="80" required aria-describedby="e4"><p class="er" id="e4"></p></div>
<div class="full"><label for="w2">Email</label><input id="w2" type="email" autocomplete="email" maxlength="160" required aria-describedby="e2"><p class="er" id="e2"></p></div>
<div><label for="w7">Phone (optional)</label><input id="w7" type="tel" autocomplete="tel" maxlength="40"></div>
<div><label for="w3">Business (optional)</label><input id="w3" autocomplete="organization" maxlength="120"></div>
<div class="full"><label for="w5">Biggest headache right now (optional)</label><textarea id="w5" maxlength="1000"></textarea></div>
<div class="full" id="ready" hidden><label class="chk"><input type="checkbox" id="w9" aria-describedby="e9"> I understand this is an investment and I am ready to move forward.</label><p class="er" id="e9"></p></div>
<div hidden><label for="w6">Leave this empty</label><input id="w6" tabindex="-1" autocomplete="off"></div></div>
<p class="agree"><span id="agree">${CONSENT}</span> <a href="/privacy">Privacy policy</a></p>
<p id="msg" role="alert"></p><button class="btn" type="submit" aria-describedby="agree"><span>Send</span></button></form></dialog>
` + foot + '<script src="/business-lab.js?v=' + ver('business-lab.js') + '" defer></script>\n</body>\n</html>\n';
writeFileSync('business-lab.html', store);

const block = b => typeof b === 'string' ? `<p>${b}</p>` : b.h ? `<h2>${b.h}</h2>` : b.q ? `<p class="q">${b.q}</p>`
  : b.list ? `<ul>${b.list.map(x => `<li>${x}</li>`).join('')}</ul>` : b.story ? `<div class="story"><b>How we did it</b><p>${b.story}</p></div>`
  : b.gap ? (DRAFT ? `<p class="gap"><mark>${b.gap}</mark></p>` : '')
  : `<dl>${b.terms.map(([w, pic, plain]) => `<div><dt>${w}</dt><dd><b>${pic}</b>${plain}</dd></div>`).join('')}</dl>`;
mkdirSync('business-lab', { recursive: true });
CHAPTERS.forEach((c, i) => {
  const next = CHAPTERS[i + 1];
  writeFileSync(`business-lab/${c.slug}.html`, head(`/business-lab/${c.slug}`, `${c.title} | DRC Business Lab`, c.blurb.replace(/"/g, '&quot;'))
  + `<main id="main" tabindex="-1"><header class="chap" style="background:${ICON[c.cover][0]};color:${[B, O].includes(ICON[c.cover][0]) ? K : '#fff'}"><div class="w"><div><p>Chapter ${i + 1} of ${CHAPTERS.length}</p><h1>${c.title}</h1><p>${c.blurb}</p></div>${cover(c)}</div></header>
<div class="w read"><article>${c.body.map(block).join('\n')}
<section class="act"><h2>Do this today</h2><ol>${c.act.map(a => `<li>${a}</li>`).join('')}</ol></section>
${next ? `<a class="next" href="/business-lab/${next.slug}">${cover(next)}<span>Next chapter<b>${next.title}</b></span></a>` : `<a class="next" href="/business-lab#shop"><span>You read the whole thing<b>Now go build it. Pick your speed.</b></span></a>`}</article>
<aside><b>The Library</b><ol>${CHAPTERS.map((x, j) => `<li><a href="/business-lab/${x.slug}"${j === i ? ' aria-current="page"' : ''}>${x.title}</a></li>`).join('')}</ol>
<div class="nudge"><b>Rather do it with us?</b><p>Join the live workshop, or have us build it for you.</p><a class="btn" href="/business-lab#shop">Shop</a></div></aside></div></main>
` + foot + '</body>\n</html>\n');
});
const gaps = CHAPTERS.flatMap(c => c.body.filter(b => b.gap)).length, blanks = SHOP.filter(p => !p.price).length;
console.log(`Built the store and ${CHAPTERS.length} chapters. ${DRAFT ? 'Shown in yellow' : 'Not shown'}: ${blanks} prices and ${gaps} story details still to fill.`);
