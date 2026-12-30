// Builds the DRC Maintenance pages for property managers, HOAs and realtors,
// the service area pages, sitemap.xml and llms.txt.
// Run: node scripts/business-pages.mjs
//
// Rules for the copy (Ariana):
//   no fence work, no HVAC, plumbing, electrical or roof insurance advertising,
//   no "GC license", no client or vendor names, no reviews or numbers we cannot show,
//   no em dashes. Only list a city once DRC has had a work order there, or an onboarded, insured crew
//   there (reading of Ariana's Dec 30 2026 ask), and say plainly when an area is new. Only
//   describe a job as done when DRC Dash shows the repair itself was paid for, not just a visit fee.
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
// Phones keep css and js for four hours, so a new version needs a new address.
const ver = createHash('sha1').update(readFileSync(new URL('../css/pages.css', import.meta.url))).update(readFileSync(new URL('../pages.js', import.meta.url))).digest('hex').slice(0, 8);

const SITE = 'https://drcmaintenance.com';
const PHONE = '(940) 240-8882', TEL = '+19402408882', EMAIL = 'claudia@drcmaintenance.com';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const W = {
  // Ariana, Dec 28 2026: every before and after must show a dramatic result. Real, unedited DRC photos only.
  kitchen: ['kitchen-cleared-and-cleaned', 'Kitchen with belongings left on the stove and counters, then cleared and spotless', 'Kitchen cleared and cleaned in Arlington.'],
  ceiling: ['cracked-ceiling-repaired', 'Ceiling split by a long open crack, then repaired smooth and painted', 'Cracked ceiling repaired in Aubrey.'],
  paint: ['stained-ceiling-repainted', 'Stained and spotted ceiling, then the same ceiling freshly painted white', 'Stained ceiling repainted in Fort Worth.'],
  tub: ['tub-resurfaced', 'Bathtub with a large patch of finish missing, and the same tub after resurfacing', 'Damaged tub resurfaced in Fort Worth.'],
  room: ['arlington-room-ready-to-show', 'Room full of belongings, then empty and clean', 'Trash-out and clean on a vacant home in Arlington.'],
  garage: ['garage-clean-out', 'Garage full of debris, then emptied', 'Garage emptied and hauled away in Arlington.'],
  shower: ['shower-surround', 'Peeling shower wall, then a new shower surround', "Shower surround replaced in Lee's Summit."],
  ckitchen: ['clarksville-kitchen-clean', 'Clean kitchen with white counters in a new home', 'New-build clean in Clarksville, Tennessee.'],
  cliving: ['clarksville-living-area', 'Clean open living area and kitchen in a new home', 'Living area ready for the first resident in Clarksville.'],
};

const STEPS = [
  ['Send the property', 'Share the address, photos or an inspection report, and your deadline.'],
  ['Approve the scope', 'You get a written scope with line items and a price before work starts.'],
  ['We do the work', 'One DRC contact schedules the trades in order and keeps you posted.'],
  ['Get the proof', 'Before and after photos and a closeout come with every job.'],
];

const SERVICES = [
  { slug: 'make-ready-turns', nav: 'Make-ready turns', type: 'Make-ready and rental turn service', blurb: 'Move-out to rent-ready for rental homes.',
    title: 'Make-Ready Turns for Property Managers | DFW & Texas | DRC',
    desc: 'Rental turns and make-readies in Dallas-Fort Worth, San Antonio, Austin and more. Trash-out, paint, repairs, flooring and cleaning with one contact and photo proof.',
    h1: 'Make-ready turns, from move-out to rent-ready',
    intro: 'DRC Maintenance turns vacant rental homes for property managers and owners. One team handles the trash-out, repairs, paint, floors, cleaning and yard, so you are not lining up a different company for each step.',
    h2: 'What a turn can include',
    inc: [['Trash-out and haul-off', 'belongings, debris and garages cleared'], ['Interior paint', 'walls, trim, doors and cabinets'], ['Drywall and carpentry', 'patches, baseboards, doors and hardware'], ['Flooring', 'repair, replacement and carpet cleaning'], ['Kitchens and baths', 'tub and counter resurfacing, caulk and shower surrounds'], ['Final clean', 'inside cabinets, appliances and every room'], ['Yard cleanup', 'mowing, trimming and debris removal']],
    who: 'Single-family rental managers, small rental owners and investors, for one vacant home or a list of them.', shots: ['kitchen', 'ceiling', 'tub'],
    faq: [['How long does a make-ready take?', 'It depends on the scope. A clean and touch-up moves faster than a turn with flooring and full paint. You get a timeline with your scope, before you approve it.'],
      ['Can you work from our inspection report?', 'Yes. Send the move-out report or scope you already have and we price it line by line. If you do not have one, we can walk the home and write the scope.'],
      ['Do you send photos?', 'Yes. Every job comes with before and after photos and a closeout.'],
      ['Can we approve only part of the scope?', 'Yes. The scope is itemized, so you can approve, change or remove lines.']] },
  { slug: 'property-maintenance', nav: 'Property maintenance', type: 'Property maintenance service', blurb: 'Work orders for occupied and vacant rentals.',
    title: 'Property Maintenance for Rental Homes | Dallas-Fort Worth | DRC',
    desc: 'Property maintenance for managers and rental owners: drywall, doors, windows, paint, appliances, gutters, yard work and more. Clear scopes, updates and photos on every work order.',
    h1: 'Property maintenance for rental homes',
    intro: 'Send DRC Maintenance your work orders for occupied and vacant homes. We contact the resident, get the job scheduled, and send you the scope, price and photos in one place.',
    h2: 'Work orders we handle',
    inc: [['Drywall and paint', 'ceiling repairs, patches and touch-ups'], ['Doors and windows', 'frames, locks, screens and glass'], ['Garage doors', 'repairs and opener replacement'], ['Appliances', 'diagnosis and repair'], ['Exterior', 'gutters, siding, vents and small concrete work'], ['Yard and trees', 'cleanups, trimming and removals'], ['Securing a home', 'door and lock repair after a break-in']],
    who: 'Property managers, owners with a few rentals, and companies with homes in more than one city.', shots: ['ceiling', 'shower', 'paint'],
    faq: [['Do you work with occupied homes?', 'Yes. We contact the resident to schedule and keep you updated on the work order.'],
      ['Do you use our work order system?', 'We already work in several property management portals, and we also take work orders by email. Tell us what you use.'],
      ['Will I know the price first?', 'Yes. You get the scope and price for approval before the repair. If a visit is needed to diagnose the problem, we tell you that cost first.'],
      ['Can you provide insurance and a W-9?', 'Yes. We send our certificate of insurance and W-9 when you set us up as a vendor.']] },
  { slug: 'hoa-maintenance', nav: 'HOA maintenance', type: 'HOA and community maintenance service', blurb: 'Common areas, clubhouses and grounds.',
    title: 'HOA Maintenance in Dallas-Fort Worth | DRC Maintenance',
    desc: 'HOA and community maintenance in Dallas-Fort Worth: grounds cleanup, tree trimming, painting, pressure washing, repairs and clubhouse cleaning, with scopes your board can review.',
    h1: 'HOA maintenance your board can follow',
    intro: 'DRC Maintenance helps community managers and HOA boards take care of common areas. You get a written scope to share with the board, one contact, and photos when the work is done.',
    h2: 'Community work we take on',
    inc: [['Grounds', 'cleanups, mowing and landscape beds'], ['Trees', 'trimming, removals and storm debris'], ['Painting', 'clubhouses, mailbox areas and trim'], ['Pressure washing', 'sidewalks, entries and pool decks'], ['Repairs', 'doors, drywall, siding and gutters'], ['Cleaning', 'clubhouses, restrooms and shared rooms'], ['Haul-off', 'dumped items and bulk debris']],
    who: 'HOA boards, community association managers, townhome and condo communities.', shots: ['garage', 'paint', 'ceiling'],
    faq: [['Can you price a project for a board meeting?', 'Yes. Tell us the meeting date and we send an itemized scope the board can review.'],
      ['Do you take one-time projects?', 'Yes. You can start with one repair or cleanup.'],
      ['Do you carry insurance?', 'Yes. We can send our certificate of insurance to your management company.']] },
  { slug: 'realtor-repairs', nav: 'Realtor repairs', type: 'Pre-listing and pre-closing home repair service', blurb: 'Listing prep and repairs before closing.',
    title: 'Realtor Repairs & Listing Prep in Dallas-Fort Worth | DRC',
    desc: 'Listing prep and pre-closing repairs for Dallas-Fort Worth realtors: haul-off, paint, drywall, doors, flooring, cleaning and yard work, with a written scope and photos.',
    h1: 'Listing prep and repairs for realtors',
    intro: 'Send us the listing or the repair list. DRC Maintenance gets the home cleared, repaired, painted and cleaned, with photos you can share with your seller.',
    h2: 'Before the photos and before closing',
    inc: [['Clear-out', 'furniture, belongings and garages'], ['Paint', 'touch-ups or full interior'], ['Repairs', 'drywall, doors, trim, hardware and caulk'], ['Floors', 'repair, replacement and carpet cleaning'], ['Deep clean', 'kitchens, baths and every room'], ['Curb appeal', 'yard cleanup, trimming and pressure washing']],
    who: 'Listing agents, buyer agents with a repair list, and agents selling vacant, inherited or bank-owned homes.', shots: ['room', 'kitchen', 'paint'],
    faq: [['Can you work from an inspection repair list?', 'Yes. Send the agreed list and the closing date. We price each item we can take on and tell you right away if one needs a specialist.'],
      ['Who pays for the work, and when?', 'The seller or buyer approves the scope and pays when the work is done. We do not wait for closing.'],
      ['Can you access a vacant home?', 'Yes. Share the access details once the work is approved and we send photos throughout.']] },
  { slug: 'trash-outs-property-preservation', nav: 'Trash-outs and vacant homes', type: 'Trash-out and property preservation service', blurb: 'Haul-off, cleaning and securing.',
    title: 'Trash-Outs & Property Preservation in Texas | DRC Maintenance',
    desc: 'Trash-outs, cleanouts, lock changes, yard care and property preservation for vacant homes. Before and after photos on every job. Dallas-Fort Worth, San Antonio, Austin and more.',
    h1: 'Trash-outs and care for vacant homes',
    intro: 'DRC Maintenance started in bank-owned homes, so vacant property work is familiar ground. We clear, clean and secure the home, and document each room.',
    h2: 'Vacant property services',
    inc: [['Trash-outs', 'furniture, debris, garages and sheds'], ['Cleaning', 'sweep-outs, deep cleans and move-in cleans'], ['Securing', 'lock changes, door repair and board-ups'], ['Yard care', 'grass cuts, trimming and debris'], ['Condition photos', 'dated photos for your file'], ['Repairs', 'drywall, paint, doors and flooring to get the home ready']],
    who: 'Property managers, asset managers, realtors with vacant listings, and owners between residents.', shots: ['garage', 'room', 'kitchen'],
    faq: [['What happens to what we remove?', 'We haul it off and dispose of it. If anything needs to be kept, tell us before the job starts.'],
      ['Can you make the home rent-ready after?', 'Yes. We can price the trash-out and the make-ready together.'],
      ['Do you document the job?', 'Yes. You get before and after photos of the rooms, garage and yard we work on.']] },
  // Only areas where Dash shows an onboarded, insured crew that cleans (checked Dec 30 2026).
  { slug: 'move-out-cleaning', nav: 'Move-out cleaning', type: 'Move-out and make-ready cleaning service', blurb: 'Vacant rental cleans between residents.',
    areas: ['dallas-fort-worth', 'denver-colorado-springs', 'kansas-city', 'nashville-tn'],
    title: 'Move-Out Cleaning for Property Managers & Realtors | DRC',
    desc: 'Move-out and make-ready cleaning for rentals and listings in Dallas-Fort Worth, Denver, Colorado Springs, Kansas City and Nashville. Photos of every room.',
    h1: 'Move-out cleaning for rentals and listings',
    intro: 'DRC Maintenance cleans vacant homes for property managers, realtors and rental owners. Send the address and the date you need it ready, and you get photos of the finished rooms.',
    h2: 'What a move-out clean can include',
    inc: [['Kitchen', 'inside cabinets, drawers and appliances'], ['Bathrooms', 'tubs, showers, toilets and vanities'], ['Floors', 'vacuumed, swept and mopped, with carpet cleaning priced separately'], ['Rooms and closets', 'baseboards, sills, blinds, fans and shelves'], ['New-build and after-repair cleans', 'dust and debris from the work'], ['Haul-off first', 'if belongings were left behind, we can clear the home before we clean']],
    who: 'Property managers between residents, realtors getting a listing ready for photos, builders with finished homes, and rental owners.', shots: ['kitchen', 'ckitchen', 'room'],
    faq: [['Can you clean several homes?', 'Yes. Send the addresses and move-in dates and we give you a schedule we can keep.'],
      ['Does the home need to be empty?', 'For a move-out clean, yes. If items were left behind, tell us and we can price the haul-off with the clean.'],
      ['Can you fix things too?', 'Yes. We can price paint, drywall and small repairs with the clean, so the home is ready in one job.'],
      ['Do you send photos?', 'Yes. You get photos of the finished rooms.']] },
];

const AREAS = [
  { slug: 'dallas-fort-worth', name: 'Dallas-Fort Worth', short: 'DFW, Texas', region: 'Texas',
    cities: ['Dallas', 'Fort Worth', 'Arlington', 'Grand Prairie', 'Frisco', 'Garland', 'Rowlett', 'Rockwall', 'Princeton', 'Celina', 'Corinth', 'Keller', 'Southlake', 'Burleson', 'Crowley', 'Cedar Hill', 'DeSoto', 'Aubrey'],
    title: 'Property Maintenance & Make-Readies in Dallas-Fort Worth | DRC',
    desc: 'DRC Maintenance serves property managers, HOAs and realtors across Dallas-Fort Worth with make-ready turns, repairs, trash-outs, paint and cleaning. Call (940) 240-8882.',
    intro: 'Dallas-Fort Worth is home for DRC Maintenance. We turn vacant rentals, handle work orders and prepare homes for sale on both sides of the metroplex, from Rockwall and Princeton to Fort Worth and Burleson.',
    note: 'Our recent DFW work includes a kitchen, tub and paint turn in Fort Worth, a full trash-out and clean in Arlington, a French door frame in Rockwall, ceiling paint in Fort Worth and a garage door in Celina.',
    shots: ['ceiling', 'room', 'garage'], also: ['make-ready-turns', 'property-maintenance', 'hoa-maintenance', 'realtor-repairs', 'trash-outs-property-preservation', 'move-out-cleaning'],
    faq: [['Do you cover both Dallas and Fort Worth?', 'Yes. We work in Dallas, Tarrant, Collin, Denton and Rockwall counties, plus nearby cities. Send the address and we confirm.'], ['Can you handle several vacant homes at once?', 'Tell us the addresses and move-in dates and we will give you a schedule we can keep.']] },
  { slug: 'san-antonio', name: 'San Antonio', short: 'San Antonio, Texas', region: 'Texas', cities: ['San Antonio', 'Live Oak', 'Converse'],
    title: 'Property Maintenance & Make-Readies in San Antonio | DRC',
    desc: 'Make-ready turns, repairs, trash-outs and occupied-home maintenance for San Antonio property managers. One contact, clear scopes and photos on every job.',
    intro: 'DRC Maintenance supports San Antonio property managers with work orders in occupied homes and turns between residents, including Live Oak and Converse.',
    note: 'Recent San Antonio area work includes an emergency door repair after a break-in and appliance service in Live Oak and Converse.',
    shots: ['shower', 'ceiling', 'paint'], also: ['property-maintenance', 'make-ready-turns', 'trash-outs-property-preservation'],
    faq: [['Do you work outside Loop 1604?', 'Yes, including Live Oak and Converse. Send the address and we confirm.'], ['Do you take emergency work orders?', 'Call (940) 240-8882 with the address and what happened, and we will tell you what we can do and when.']] },
  { slug: 'austin', name: 'Austin', short: 'Austin, Texas', region: 'Texas', cities: ['Austin', 'Round Rock', 'Pflugerville', 'Leander', 'Liberty Hill', 'Kyle'],
    title: 'Property Maintenance & Make-Readies in Austin & Round Rock | DRC',
    desc: 'Property maintenance and make-ready turns for rental homes in Austin, Round Rock, Pflugerville, Leander, Liberty Hill and Kyle. Clear scopes and photo proof.',
    intro: 'DRC Maintenance takes rental work orders from Kyle up through Austin, Round Rock, Pflugerville, Leander and Liberty Hill.',
    note: 'Recent Austin area work includes a ceiling assessment in Austin, a tree inspection in Round Rock and an item removal in Kyle.',
    shots: ['ceiling', 'shower', 'garage'], also: ['property-maintenance', 'make-ready-turns', 'trash-outs-property-preservation'],
    faq: [['Do you serve the suburbs north of Austin?', 'Yes, including Round Rock, Pflugerville, Leander and Liberty Hill.'], ['Can you scope a vacant unit for us?', 'Yes. We can walk the unit, take photos and send an itemized scope.']] },
  { slug: 'kansas-city', name: 'Kansas City', short: 'Kansas City, MO and KS', region: 'Missouri and Kansas', cities: ['Kansas City', 'Overland Park', 'Olathe', 'Lenexa', 'Shawnee', "Lee's Summit", 'Blue Springs', 'Independence'],
    title: 'Property Maintenance in Kansas City & Overland Park | DRC',
    desc: "Rental property maintenance on both sides of the Kansas City metro: garage doors, gutters, siding, concrete, windows, drywall, paint and turns. Overland Park to Lee's Summit.",
    intro: "DRC Maintenance works on both sides of the state line, from Overland Park, Olathe and Shawnee to Kansas City, Lee's Summit and Independence.",
    note: 'Recent Kansas City area work includes gutters and a garage door opener in Overland Park, and a yard repair in Shawnee.',
    shots: ['shower', 'ceiling', 'garage'], also: ['property-maintenance', 'make-ready-turns', 'move-out-cleaning'],
    faq: [['Do you work in both Kansas and Missouri?', 'Yes. We take work orders on both sides of the metro.'], ['Do you handle exterior repairs?', 'Yes. We have done gutter, garage door and yard repairs here, and we can price siding and small concrete work.']] },
  { slug: 'denver-colorado-springs', name: 'Denver and Colorado Springs', short: 'Front Range, Colorado', region: 'Colorado', cities: ['Aurora', 'Lafayette', 'Laporte', 'Castle Rock', 'Colorado Springs', 'Peyton'],
    title: 'Rental Turns & Maintenance in Denver & Colorado Springs | DRC',
    desc: 'Make-ready turns and property maintenance along the Colorado Front Range, including Aurora, Lafayette, Castle Rock and Colorado Springs. Itemized scopes and photos.',
    intro: 'DRC Maintenance turns rental homes along the Front Range, with completed turns in Colorado Springs and Peyton and work orders around Denver.',
    note: 'Recent Colorado work includes full rental turns in Colorado Springs and Peyton, appliance repair in Aurora, and sprinkler winterization in Lafayette and Laporte.',
    shots: ['tub', 'kitchen', 'ceiling'], also: ['make-ready-turns', 'property-maintenance', 'move-out-cleaning'],
    faq: [['Do you handle full turns in Colorado?', 'Yes. We have completed turns in Colorado Springs and Peyton.'], ['Do you do sprinkler winterization?', 'Yes, for rental homes in the fall. Schedule early, before the first freeze.']] },
  { slug: 'nashville-tn', name: 'Nashville', short: 'Nashville, Tennessee', region: 'Tennessee', cities: ['Nashville', 'Antioch', 'Clarksville', 'Murfreesboro', 'Franklin', 'Goodlettsville'],
    title: 'Property Maintenance & Make-Readies in Nashville, TN | DRC',
    desc: 'Make-ready turns, new-construction cleaning and property maintenance for rental homes across the Nashville area, including Antioch, Murfreesboro and Clarksville.',
    intro: 'DRC Maintenance serves the whole Nashville area, from Antioch, Franklin and Murfreesboro up through Goodlettsville and Clarksville. We get rental homes ready for the next resident and handle repairs in between.',
    note: 'Recent Nashville area work includes a maintenance work order in Antioch and five new homes in Clarksville taken from construction dust to move-in ready.',
    shots: ['ckitchen', 'cliving', 'ceiling'], also: ['make-ready-turns', 'property-maintenance', 'move-out-cleaning'],
    faq: [['Do you cover all of the Nashville area?', 'Yes. We work in Nashville and the towns around it, out to Murfreesboro and Clarksville. Send the address and we confirm.'], ['What is in a new-build clean?', 'Kitchens, cabinets, showers, vanities, floors, carpet, blinds, sills and closets, with photos of the finished rooms.'], ['Can you clean several homes in a row?', 'Yes. Send the addresses and move-in dates and we schedule them together.']] },
  // New area Ariana asked for Dec 30 2026: insured crews are onboarded, but no DRC work order here yet, so the copy claims no past work.
  { slug: 'memphis-tn', name: 'Memphis', short: 'Memphis, Tennessee', region: 'Tennessee', cities: ['Memphis', 'Germantown', 'Collierville', 'Cordova', 'Southaven, MS', 'Olive Branch, MS', 'Horn Lake, MS', 'West Memphis, AR'],
    title: 'Property Maintenance & Make-Readies in Memphis, TN | DRC',
    desc: 'Make-ready turns, repairs, paint, flooring and cleanouts for rental homes in Memphis, Germantown, Collierville, Southaven and Olive Branch. Call (940) 240-8882.',
    intro: 'DRC Maintenance is now taking work in the Memphis area, from Germantown and Collierville to Southaven, Olive Branch and West Memphis. We help property managers, realtors and rental owners get homes ready and keep them maintained.',
    note: 'Memphis is a new area for us, and we have local crews ready for turns, paint, drywall, flooring, cleanouts and general repairs. The photos below are from our jobs in other cities.',
    shots: ['ceiling', 'kitchen', 'shower'], also: ['make-ready-turns', 'property-maintenance', 'trash-outs-property-preservation'],
    faq: [['Do you cover the Mississippi and Arkansas side?', 'Yes. We take work in DeSoto County, Mississippi and in West Memphis, Arkansas. Send the address and we confirm.'], ['Can we start with one home?', 'Yes. Send one address or one work order and see how we do.']] },
];

const ORG = {
  '@type': 'HomeAndConstructionBusiness', '@id': SITE + '/#business', name: 'DRC Maintenance', legalName: 'Dedicated Resource Center LLC',
  url: SITE + '/', telephone: TEL, email: EMAIL, logo: SITE + '/img/drc-logo.png', image: SITE + '/img/site/share.jpg',
  description: 'Family-owned property maintenance company for property managers, HOAs, realtors and rental owners. Make-ready turns, repairs, trash-outs, paint and cleaning.',
  areaServed: AREAS.map(a => ({ '@type': 'Place', name: `${a.name}${a.name.includes(',') ? '' : ', ' + a.region}` })),
};
const byService = Object.fromEntries(SERVICES.map(s => [s.slug, s]));

const nav = `<nav aria-label="Main"><div class="wrap">
  <a class="logo" href="/"><img src="/img/site/logo.webp" width="90" height="60" alt="DRC Maintenance home"></a>
  <button class="menu" type="button" aria-expanded="false" aria-controls="nl">Menu</button>
  <ul id="nl"><li><a href="/make-ready-turns">Turns</a></li><li><a href="/property-maintenance">Maintenance</a></li><li><a href="/hoa-maintenance">HOAs</a></li><li><a href="/realtor-repairs">Realtors</a></li><li><a href="/service-areas">Service areas</a></li><li><a href="/about">About</a></li><li><a class="btn" href="#quote">Request a quote</a></li></ul>
</div></nav>`;
const footer = `<footer><div class="wrap">
  <div><b>DRC Maintenance</b>Dedicated Resource Center LLC<br>Family-owned property maintenance.<br><a href="tel:${TEL}">${PHONE}</a><br><a href="mailto:${EMAIL}">${EMAIL}</a></div>
  <div><b>Services</b><ul>${SERVICES.map(s => `<li><a href="/${s.slug}">${s.nav}</a></li>`).join('')}<li><a href="/home-services">Home Services</a></li></ul></div>
  <div><b>Service areas</b><ul>${AREAS.map(a => `<li><a href="/areas/${a.slug}">${a.name}</a></li>`).join('')}</ul></div>
  <div><b>Company</b><ul><li><a href="/about">About us</a></li><li><a href="/privacy">Privacy policy</a></li><li><a href="/terms">Terms of service</a></li></ul></div>
</div></footer>`;

const form = (page, service) => `<section class="tint" id="quote"><div class="wrap two">
  <div><h2>Tell us about the property</h2><p class="lede">Send the city, what the home needs and your deadline. We respond within one business day.</p>
  <p>Prefer to talk? Call or text <a href="tel:${TEL}">${PHONE}</a> or email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p></div>
  <form id="qf" data-page="${esc(page)}" data-service="${esc(service)}" novalidate><div class="f">
    <div><label for="q1">First name</label><input id="q1" autocomplete="given-name" required></div>
    <div><label for="q2">Last name</label><input id="q2" autocomplete="family-name"></div>
    <div><label for="q3">Email</label><input id="q3" type="email" autocomplete="email" required></div>
    <div><label for="q4">Phone</label><input id="q4" type="tel" autocomplete="tel"></div>
    <div><label for="q5">Company</label><input id="q5" autocomplete="organization"></div>
    <div><label for="q6">I am a</label><select id="q6"><option>Property manager</option><option>HOA or community manager</option><option>Realtor</option><option>Rental owner or investor</option><option>Other</option></select></div>
    <div class="full"><label for="q7">City, scope and deadline</label><textarea id="q7"></textarea></div></div>
    <button class="btn" type="submit">Send request</button><p id="msg" role="status"></p></form>
</div></section>`;

const steps = `<section><div class="wrap"><h2>How it works</h2><ol class="steps">${STEPS.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol></div></section>`;
const work = (keys, h) => `<section><div class="wrap"><h2>${h}</h2><div class="work">${keys.map(k => `<figure><img src="/img/work/${W[k][0]}.webp" width="900" height="954" loading="lazy" alt="${esc(W[k][1])}"><figcaption>${W[k][2]}</figcaption></figure>`).join('')}</div></div></section>`;
const faq = list => `<section><div class="wrap faq"><h2>Common questions</h2>${list.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</div></section>`;
const hero = (h1, intro, k, cta = 'Request a quote') => `<header class="hero"><div class="wrap"><div><h1>${esc(h1)}</h1><p>${esc(intro)}</p><div class="acts"><a class="btn" href="#quote">${cta}</a><a class="btn line" href="tel:${TEL}">Call ${PHONE}</a></div></div>
  <figure><img src="/img/work/${W[k][0]}.webp" width="900" height="954" fetchpriority="high" alt="${esc(W[k][1])}"><figcaption>${W[k][2]}</figcaption></figure></div></header>`;

function page({ path, title, desc, body, graph, crumbs }) {
  const url = SITE + path;
  const g = [ORG, ...graph];
  if (crumbs) g.push({ '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + p })) });
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="DRC Maintenance">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/img/site/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="/img/drc-logo.png">
<link rel="stylesheet" href="/css/pages.css?v=${ver}">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': g }).replace(/</g, '\\u003c')}</script>
<script type="module">import { initTracking } from '/tracking.js'; initTracking();</script>
</head>
<body>
${nav}
<main>
${crumbs ? `<div class="wrap crumb" style="padding-bottom:16px">${crumbs.map(([n, p], i) => i === crumbs.length - 1 ? esc(n) : `<a href="${p}">${esc(n)}</a> / `).join('')}</div>` : ''}
${body}
</main>
${footer}
<script src="/pages.js?v=${ver}" defer></script>
</body>
</html>
`;
}

const root = new URL('..', import.meta.url);
const out = (p, s) => writeFileSync(new URL(p, root), s);
mkdirSync(new URL('areas/', root), { recursive: true });
const urls = ['/'];

for (const s of SERVICES) {
  const path = '/' + s.slug; urls.push(path);
  const areaLinks = AREAS.filter(a => !s.areas || s.areas.includes(a.slug)).map(a => `<li><a href="/areas/${a.slug}">${a.name}</a><span>${a.cities.slice(0, 5).join(', ')}</span></li>`).join('');
  out(s.slug + '.html', page({ path, title: s.title, desc: s.desc, crumbs: [['Home', '/'], [s.nav, path]],
    graph: [{ '@type': 'Service', name: s.nav, serviceType: s.type, description: s.desc, url: SITE + path, provider: { '@id': SITE + '/#business' }, areaServed: s.areas ? AREAS.filter(a => s.areas.includes(a.slug)).map(a => ({ '@type': 'Place', name: `${a.name}, ${a.region}` })) : ORG.areaServed }],
    body: hero(s.h1, s.intro, s.shots[0]) +
      `<section><div class="wrap two"><div><h2>${esc(s.h2)}</h2><ul class="list">${s.inc.map(([a, b]) => `<li><b>${a}:</b> ${b}</li>`).join('')}</ul></div><div><h2>Who we work with</h2><p class="lede">${esc(s.who)}</p><p>You deal with one DRC contact for the whole job. If something changes on site, you hear about it before any extra work is done.</p></div></div></section>` +
      steps.replace('<section>', '<section class="tint">') + work(s.shots, 'Our work') +
      `<section class="tint"><div class="wrap"><h2>Where we work</h2><ul class="links">${areaLinks}</ul></div></section>` + faq(s.faq) + form(s.nav, s.nav) }));
}
for (const a of AREAS) {
  const path = '/areas/' + a.slug; urls.push(path);
  out(`areas/${a.slug}.html`, page({ path, title: a.title, desc: a.desc, crumbs: [['Home', '/'], ['Service areas', '/service-areas'], [a.name, path]],
    graph: [{ '@type': 'Service', name: `Property maintenance in ${a.name}`, serviceType: 'Property maintenance', url: SITE + path, provider: { '@id': SITE + '/#business' }, areaServed: a.cities.map(c => ({ '@type': 'City', name: c })) }],
    body: hero(`Property maintenance and make-readies in ${a.name}`, a.intro, a.shots[0]) +
      `<section><div class="wrap two"><div><h2>What we do here</h2><ul class="list">${a.also.map(k => `<li><a href="/${k}"><b>${byService[k].nav}</b></a>: ${byService[k].blurb}</li>`).join('')}</ul></div><div><h2>Cities we serve</h2><p class="lede">${esc(a.cities.join(', '))}.</p><p>${esc(a.note)}</p></div></div></section>` +
      steps.replace('<section>', '<section class="tint">') + work(a.shots, 'Photos from our jobs') + faq(a.faq) + form(a.name, 'Property maintenance') }));
}
{
  const path = '/service-areas'; urls.push(path);
  out('service-areas.html', page({ path, title: 'Service Areas: Texas, Kansas City, Colorado & Tennessee | DRC', desc: 'Where DRC Maintenance works: Dallas-Fort Worth, San Antonio, Austin, Kansas City, Denver, Colorado Springs, Nashville and Memphis. See the cities in each area.',
    crumbs: [['Home', '/'], ['Service areas', path]], graph: [],
    body: hero('Where DRC Maintenance works', 'We are based in the Dallas-Fort Worth area and work in Texas, Kansas City, Colorado and Tennessee. Pick your area, or send the address and we will confirm.', 'kitchen') +
      `<section><div class="wrap"><h2>Areas and cities</h2><ul class="list">${AREAS.map(a => `<li><a href="/areas/${a.slug}"><b>${a.name}</b></a>: ${a.cities.join(', ')}</li>`).join('')}</ul></div></section>` + form('Service areas', 'Property maintenance') }));
}
urls.push('/about', '/home-services', ...['airbnb-turnover-cleaning', 'carpet-cleaning', 'closet-organizing', 'complete-home-care', 'essential-home-cleaning', 'handyman', 'home-repairs', 'landscaping', 'laundry-and-linens', 'move-in-move-out-cleaning', 'pantry-organizing', 'refrigerator-organizing', 'signature-deep-cleaning'].map(s => '/services/' + s), '/privacy', '/terms');
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
out('llms.txt', `# DRC Maintenance

> DRC Maintenance (Dedicated Resource Center LLC) is a family-owned property maintenance company based in the Dallas-Fort Worth area. It serves property managers, HOAs, realtors and rental owners with make-ready turns, repairs, trash-outs, paint and cleaning.

- Phone (call or text): ${PHONE}
- Email: ${EMAIL}
- Response time: within one business day
- Every job includes before and after photos. Scope and price are approved before work starts.
- Certificate of insurance and W-9 available on request.

## Services

${SERVICES.map(s => `- [${s.nav}](${SITE}/${s.slug}): ${s.desc}`).join('\n')}
- [DRC Home Services](${SITE}/home-services): cleaning, organizing, handyman work and yard care for homeowners.

## Service areas

${AREAS.map(a => `- [${a.name}](${SITE}/areas/${a.slug}): ${a.cities.join(', ')}`).join('\n')}

## Company

- [About DRC](${SITE}/about)
- [Request a quote](${SITE}/#contact)
`);
console.log(urls.length, 'urls in sitemap');
