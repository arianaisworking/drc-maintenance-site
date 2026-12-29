// The Library of Resources for DRC Business Lab. Built by scripts/business-lab.mjs.
//
// Rules for the copy (Ariana):
//   tell how we built DRC, simple enough for someone who only knows the chat box;
//   explain a term with a jobsite picture, then push the reader to act;
//   no client or vendor names, no pay, margins or private numbers, no em dashes;
//   every date here comes from the history of our own systems. A fact we don't have
//   goes in as {gap:'...'} for Ariana. Never fill one in with a guess.
//
// Blocks: 'text' paragraph, {h} heading, {q} big line, {list:[...]}, {terms:[[word, picture, plain]]}, {story}, {gap}.
export const CHAPTERS = [
  { slug: 'more-than-a-chat-box', cover: 'chat', title: 'It does more than chat', time: 'Start here',
    blurb: 'Most people use AI like a smarter search bar. That is the smallest thing it does.',
    body: [
      'Most people meet AI the same way. You open the app, ask a question, get an answer, and close it. Maybe it fixes an email. Maybe it writes a caption.',
      'That is fine for day one. But look at who is still doing the work. You opened it. You asked. You copied the answer, pasted it somewhere, and remembered to follow up. You are still the engine.',
      { q: 'If you are the one carrying the answer to the next step, you did not take work off your plate. You added an app to it.' },
      { h: 'How we started' },
      { gap: 'Ariana: what did you first use AI for, and when did it click that it could do more than answer questions?' },
      { story: 'What we can tell you is where it led. On May 26, 2026, we put up the first version of our own dashboard. No software team. We uploaded files by hand, broke things, and tried again. There were well over a hundred changes in that first week alone.' },
      'We are not coders. We are business owners who got handed an extraordinary chance to grow fast, and we took it before we felt ready.',
      { h: 'The shift' },
      'Stop asking, "What can I ask it?" Start asking, "What do I do every single week that I should never have to touch again?" That is a different tool, even though it is the same app.',
    ],
    act: ['Set a 10-minute timer.', 'Write down everything you did yesterday that was not on a job: calls, texts, quotes, invoices, chasing people.', 'Circle the one you hate the most. That is your first project. Keep the list, because you need it in chapter 3.'] },

  { slug: 'the-words-in-plain-english', cover: 'words', title: 'The words, in jobsite English', time: 'Terms',
    blurb: 'LLM, MCP, agent, prompt. What they mean, and why you should not get stuck on them.',
    body: [
      'You will hear a lot of letters thrown around. You need about eight of them, and you need them the way you need to know a breaker from a GFCI: enough to point at the right one.',
      { terms: [
        ['LLM', 'The new hire who has read every manual ever printed and has never set foot on your jobsite.', 'Large language model. The brain behind ChatGPT, Claude and the rest. It is great with words and general know-how. It knows nothing about your business until you tell it.'],
        ['Prompt', 'The work order.', 'What you tell it to do. "Fix the sink" gets you a guess. The address, the photos, the problem and the deadline get you a result.'],
        ['Context', 'The job file on the passenger seat.', 'Everything it can see while it works: your prices, your rules, the last email. Thin file, bad work.'],
        ['Hallucination', 'The guy who would rather guess than call you.', 'When it does not know, it can make up an answer and sound sure. So you check the work, the same as you would with anyone new.'],
        ['API', 'The parts counter.', 'A window where one piece of software asks another for something and gets it back.'],
        ['MCP', 'The key ring.', 'Model Context Protocol. A standard way to plug AI into your real tools, like your calendar, your email and your job list. Without it, AI talks about your work. With it, AI can do some of the work.'],
        ['Agent', 'A crew member with one job, the tools for it, and rules to follow.', 'AI that takes steps toward a goal and does not stop at an answer.'],
        ['Scheduled task', 'The alarm clock that goes to work after it rings.', 'A job AI runs at a set time without you opening anything.'],
      ] },
      { q: 'You did not learn every tool in the truck before your first job. Do not start now.' },
      'Read these once. Then go do something. The words stick when you have a reason to use them, and by chapter 5 you will be using them without thinking.',
    ],
    act: ['Open whichever AI app you already have.', 'Paste in one real message from a customer, with their name and number taken out.', 'Give it a proper work order: who you are, what the customer wants, what a good reply does, and what it must never promise.', 'Compare that to what you get from "write a reply". That gap is the whole game.'] },

  { slug: 'write-down-how-you-run', cover: 'file', title: 'Write down how you run', time: 'Foundation',
    blurb: 'AI cannot follow rules that only live in your head. Get them out.',
    body: [
      'Think about the best person who ever worked for you. On day one they were not the best. They got there because you told them, again and again, how you like things done.',
      'AI is the same, with one difference: once it is written down, you never have to say it again.',
      { story: 'We keep our rules in plain documents. How we talk to people. What has to be checked before a message goes out. What needs a yes from the owner. What we got wrong, and the rule that came out of it. Everything we run on AI reads those rules before it does anything.' },
      { h: 'What goes in the file' },
      { list: ['<b>Who you are.</b> Trade, area, hours, what you do and what you turn down.', '<b>How you talk.</b> Paste in five messages you wrote that sound like you.', '<b>Your lines in the sand.</b> Never promise a date. Never quote before seeing it. Never text after 9 PM.', '<b>What needs you.</b> Money, new prices, upset customers.', '<b>Mistakes.</b> Every time something goes wrong, add one line so it does not happen twice.'] },
      'That last one matters most. We keep a running list of our own mistakes, with the date and the lesson. It is not fun to read. It is also the most useful file we have.',
      { q: 'A rule in your head helps you. A rule on paper helps everyone who works for you, including the ones who are not people.' },
    ],
    act: ['Open the voice recorder on your phone while you drive.', 'Talk for five minutes about how you handle a new customer, from first call to getting paid.', 'Have AI turn it into a one-page set of rules.', 'Fix what it got wrong. Save it. That page goes into every chat from now on.'] },

  { slug: 'one-place-for-every-job', cover: 'board', title: 'One place for every job', time: 'Foundation',
    blurb: 'If your jobs live in texts, notebooks and memory, no helper can save you.',
    body: [
      'Here is where people skip ahead and get burned. They want the robot answering the phone, but the jobs are in three group texts, a notebook and someone\'s memory.',
      'AI cannot find what you never put anywhere. Before you hire help of any kind, give the work one home.',
      { story: 'Ours is a dashboard we built ourselves. Every job, who is on it, what was said, the photos, and what we are waiting on. It started in May 2026 as one rough web page. By October, crews had their own link to open a job, add photos and send updates from the driveway. In November we made it so an open job goes out to several crews and the first one to claim it gets it.' },
      'You do not need to build yours. A shared spreadsheet beats a perfect system you never finish. What matters is that every job has one line, and that line is true today.',
      { h: 'The five columns that do most of the work' },
      { list: ['Customer and how to reach them', 'What they need, in their words', 'Where it stands right now', 'The next step and who owns it', 'The date that next step is due'] },
      { q: 'If you got sick tomorrow, could someone else open one screen and run your week? That is the test.' },
    ],
    act: ['Make a sheet with those five columns.', 'Put in only the jobs that are open today. Do not go back and enter history.', 'Tomorrow morning, look at that sheet before you look at your texts.'] },

  { slug: 'hand-it-the-keys', cover: 'keys', title: 'Hand it the keys', time: 'Connect',
    blurb: 'The day AI stopped talking about our work and started doing it.',
    body: [
      'Up to here, you have been the go-between. AI writes, you copy. AI asks, you go look. That ends when you connect it to your tools.',
      { story: 'For us that day was October 9, 2026. We connected our AI straight to our dashboard. Before that, we would describe a job and get advice. After that, we could say "what is stuck today?" and it would open the job list, read the notes and tell us. Then it could write the update back.' },
      'That connection is the MCP from chapter 2. Picture a new hire on the first day. You can describe the shop over the phone, or you can hand over a key.',
      { h: 'Do not hand over every key at once' },
      { list: ['<b>First key: read only.</b> Calendar, email, job list. It can look and it cannot touch.', '<b>Second key: drafts.</b> It writes, you press send.', '<b>Third key: small actions.</b> Notes, reminders, status updates. Things you can undo.', '<b>Keep in your pocket: money.</b> Payments, prices and bank details stay with you.'] },
      'Many of the tools you already pay for have a connection ready to switch on. Look for "connectors" or "integrations" in your AI app\'s settings.',
      { q: 'Trust gets built the same way it does with a person. One key, one good week, then the next key.' },
    ],
    act: ['Open the settings in your AI app and find connectors.', 'Connect one thing: your calendar.', 'Ask it: "Look at my week. Where am I double-booked, and where is there room for two more estimates?"'] },

  { slug: 'put-it-on-a-schedule', cover: 'clock', title: 'Put it on a schedule', time: 'Automate',
    blurb: 'The best helper is the one you never have to remember to open.',
    body: [
      'If you have to remember to use it, you will not. Not in week three, when it is raining and two guys called out.',
      'So take yourself out of it. A scheduled task runs at a time you pick, does one check, and only bothers you if something needs you.',
      { story: 'One of ours came from a miss. A customer approved a job at 4:27 in the afternoon. Our inbox check only ran in the morning, so that approval sat all night. Nobody was lazy. The schedule was wrong. Now something looks for approvals every hour of the working day.' },
      { h: 'Good first ones' },
      { list: ['<b>Morning:</b> what is on today, what is late, who is waiting on you.', '<b>Midday:</b> any new lead nobody has answered.', '<b>Late afternoon:</b> tomorrow\'s jobs, and who still has not confirmed.', '<b>Friday:</b> work that is finished and not invoiced yet.'] },
      { h: 'What we got wrong' },
      'We set up too many. At one point our checks were opening about 35 new conversations a day, and reading them became a job of its own. We merged the ones that overlapped and made them stay quiet unless something was urgent.',
      { q: 'If your helper gives you more to read, it is not helping yet.' },
    ],
    act: ['Pick the Friday one. It is the one that finds money.', 'Set it up in your AI app if it offers scheduled tasks. If not, put a repeating reminder on your phone with the exact question to ask.', 'Run it for two weeks before you add another.'] },

  { slug: 'build-your-crew', cover: 'crew', title: 'Build your crew of agents', time: 'Automate',
    blurb: 'One job each, clear rules, and somebody checking the work.',
    body: [
      'An agent is a crew member. You would not hire one person to answer phones, frame walls and do the books. Do not build one agent to do everything either.',
      { story: 'We gave ours lanes. One watches for new work orders. One follows up on jobs that have gone quiet. One chases paperwork. One keeps an eye on money that is finished but not billed. Each has its own instructions and its own limits.' },
      { h: 'Three rules we learned the hard way' },
      { list: ['<b>One owner per task.</b> We once had two of them handle the same request, and the same person got the same email twice. Now every message has one owner.', '<b>"Sent" is not proof.</b> Our system once marked a text as sent. It never arrived. Now it has to open the conversation and see the message there before anyone says it is done.', '<b>Check before you accuse.</b> We once told someone their paperwork was missing when they had turned it in weeks before. Now nobody gets that message until every place it could be has been checked.'] },
      'You already know this. It is how you run a crew. Clear scope, one person responsible, and photos before you pay.',
      { q: 'You are not learning technology. You are learning to manage a very fast, very literal new crew.' },
      { gap: 'Ariana: about how many hours a week did this give back to you, and what did you do with them?' },
    ],
    act: ['Take the task you circled in chapter 1.', 'Write its job description: what starts it, what it does, what it must never do, and what "done" looks like.', 'Let it draft for one week while you approve everything. Loosen the leash after that, not before.'] },

  { slug: 'get-found-then-show-up', cover: 'door', title: 'Get found, then show up', time: 'Grow',
    blurb: 'A better website, more outreach, faster replies. Then a real person at the door.',
    body: [
      'Everything so far was about getting time back. This is what you spend it on.',
      { h: 'Look like who you are' },
      'You do great work and your website looks like 2011. People decide before they ever call. Show real photos of real jobs, the towns you work in, and one button that reaches you. We rebuilt ours page by page: one for each service, one for each area.',
      { h: 'Answer first' },
      { story: 'In December 2026 we turned on our own phone system. When we cannot pick up, the call still gets answered, the job details get written down, and they land where the rest of our work lives.' },
      { h: 'Knock on more doors' },
      'AI can find the property managers, realtors and builders in your area, read their websites, and draft a note that sounds like you wrote it for them. Keep it honest and keep the list small enough that you could answer every reply yourself.',
      { h: 'Then be a person' },
      'This is the part nobody can automate. Shake the hand. Walk the property. Remember the dog\'s name. There are real people near you who need work done, and most of them are tired of being ignored.',
      { gap: 'Ariana: one customer or partner you met face to face that turned into real work. No names needed.' },
      { q: 'Move at the speed of light on everything that is not human, so you have all the time in the world for everything that is.' },
    ],
    act: ['Pick five businesses within 20 minutes of you that could send you work.', 'Have AI look each one up and draft a short note.', 'Rewrite the first line of each one yourself.', 'Then walk into one of them in person this week.'] },
];
