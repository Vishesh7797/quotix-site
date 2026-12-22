import type { Metadata } from "next";

export const SITE = {
  url: "https://www.quotixai.com",
  name: "Quotix",
  email: "vishesh@quotixai.com",
};

export type Faq = { q: string; a: string };
export type Offer = {
  slug: string; name: string; line: string; title: string; description: string;
  h1: string; lead: string;
  doesTitle: string; does: { t: string; d: string }[];
  stepsTitle: string; steps: { t: string; d: string }[];
  faqs: Faq[]; formTitle: string;
};

export const OFFERS: Offer[] = [
  {
    slug: "ai-implementation",
    name: "AI implementation",
    line: "Agents that answer customers, chase leads and process the paperwork.",
    title: "AI Implementation and AI Agents for Businesses",
    description: "Quotix builds AI agents that run support, sales follow-up, paperwork and reporting inside the tools you already use. Working with businesses worldwide.",
    h1: "Put AI agents to work in your business",
    lead: "An agent reads the message, checks your systems, does the task and tells you when it’s done. We find the work worth handing over, build agents that do it inside your existing tools, and run them for you.",
    doesTitle: "What agents can take over",
    does: [],
    stepsTitle: "From first call to working agent",
    steps: [
      { t: "Map the work", d: "We go through a normal week with your team and find the jobs that eat the most hours." },
      { t: "Build the first agent", d: "One job, connected to your real tools and tested on your own past work." },
      { t: "Run it alongside your team", d: "People approve its work at first. You decide when it can act alone, and on what." },
      { t: "Add the next one", d: "We monitor it, improve it and move on to the next job on the list." },
    ],
    faqs: [
      { q: "What’s the difference between a bot and an agent?", a: "A bot replies. An agent finishes the job: it reads the request, looks things up, updates your systems, sends the reply and logs what it did. We build both, and they often work together." },
      { q: "Which tools do your agents work with?", a: "Gmail, Outlook, Google Workspace, Microsoft 365, Slack, WhatsApp, HubSpot, Salesforce, Zoho, Shopify, Stripe, Razorpay, QuickBooks, Meta and Google Ads, and almost anything with an API." },
      { q: "Which AI models do you use?", a: "Claude, GPT and Gemini. We test them on your actual task and pick the one that does it best for the cost." },
      { q: "How do you stop an agent making a mistake?", a: "Each agent gets clear limits. Payments, refunds, contracts and anything unusual wait for a person’s approval, and every action is logged so you can see what happened and why." },
      { q: "Is our data safe?", a: "An agent only gets access to what its job needs, in accounts you own. We agree in writing where data is stored and who can see it." },
      { q: "What does it cost?", a: "A fixed build fee and a monthly fee to run it, both in writing before work starts. AI usage has a spending limit that you set." },
      { q: "Do you work with companies in my country?", a: "Yes. We work remotely with businesses anywhere in the world." },
    ],
    formTitle: "Tell us what you’d hand over first",
  },
  {
    slug: "whatsapp-bot",
    name: "WhatsApp bot",
    line: "Replies to enquiries, books appointments and sends reminders, day or night.",
    title: "WhatsApp Bots for Clinics and Businesses",
    description: "A WhatsApp bot that answers enquiries, asks the right questions, books appointments and sends reminders. Built, hosted and run by Quotix.",
    h1: "A WhatsApp bot that replies while you’re busy",
    lead: "People message three businesses and go with the one that answers. Your bot replies straight away, asks what they need, offers a time and hands the chat to your team when a person should take over.",
    doesTitle: "What it handles",
    does: [
      { t: "First replies", d: "Timings, location, services and prices, in the words you’ve approved and the language they write in." },
      { t: "Sorting enquiries", d: "It asks two or three questions, so your team calls the people who are ready to book first." },
      { t: "Bookings", d: "It offers open slots, confirms the time and logs it in a Google Sheet your staff can already use." },
      { t: "Reminders", d: "Messages before the visit and follow-ups after it, for customers who have agreed to hear from you." },
      { t: "Handover", d: "Anything medical, urgent or unusual goes to a person, with the whole chat in front of them." },
    ],
    stepsTitle: "From first call to live bot",
    steps: [
      { t: "We read your real chats", d: "Twenty or thirty past enquiries show us what people ask and where they drop off." },
      { t: "You approve the script", d: "Every reply, price and handover rule, before anything is switched on." },
      { t: "Your team tests it", d: "You message it from your own phones and try to break it. We fix what you find." },
      { t: "It goes live and we watch it", d: "We host it, read the chats it struggled with and improve the answers." },
    ],
    faqs: [
      { q: "Will people know they’re talking to a bot?", a: "Yes. It introduces itself as your assistant and brings in a person whenever someone asks for one." },
      { q: "Can it give medical advice?", a: "No. It handles timings, prices, bookings and reminders. Symptoms and treatment questions go to your team." },
      { q: "Do I need a new WhatsApp number?", a: "Often you can keep your current one. We check your setup on the first call." },
      { q: "Does WhatsApp charge for messages?", a: "On the official WhatsApp Business Platform, Meta charges for some types of message. We build on that platform and pass Meta’s charges on at cost." },
      { q: "What does it cost?", a: "There’s a one-time build fee and a monthly fee for hosting and changes. You get both in writing after the demo." },
    ],
    formTitle: "See a bot built around your enquiries",
  },
  {
    slug: "seo",
    name: "SEO and AI search",
    line: "Shows up when people ask Google, Maps or ChatGPT for a business like yours.",
    title: "SEO and AI Search Optimisation (GEO) Services",
    description: "SEO that covers Google, Google Maps and AI answers from ChatGPT and Gemini. Technical fixes, useful pages and a clear monthly report.",
    h1: "Get found on Google, and in the answer ChatGPT gives",
    lead: "People still search Google. More of them now ask an AI assistant which clinic or company to pick. Both read the same things: a fast site, clear pages and consistent facts about your business. We put those in place and keep them current.",
    doesTitle: "What we work on",
    does: [
      { t: "Technical fixes", d: "Pages Google can’t read, duplicate pages, slow loading, missing sitemaps and page titles that say nothing." },
      { t: "Pages that answer questions", d: "Cost, comparison and “which one should I choose” pages, written from what your customers ask." },
      { t: "Google Business Profile", d: "Categories, services, photos and a steady way to ask real customers for reviews." },
      { t: "AI search", d: "Clear facts and structured data, so assistants describe you correctly and have something to cite." },
      { t: "Reporting", d: "Which searches you appear for, which pages bring enquiries and what we’re doing next." },
    ],
    stepsTitle: "How the work runs",
    steps: [
      { t: "Audit", d: "We check your site, your Google profile and what AI assistants say about you today." },
      { t: "Fix the base", d: "Technical problems first. New articles don’t help a site Google can’t read." },
      { t: "Publish", d: "A set number of pages each month, each approved by you before it goes up." },
      { t: "Review", d: "We drop what isn’t working and put the time into what is." },
    ],
    faqs: [
      { q: "What is GEO, and is it different from SEO?", a: "GEO stands for generative engine optimisation: helping AI assistants find, understand and cite you. Most of it is good SEO, plus clearer facts and structured data. We do both together." },
      { q: "How long does SEO take?", a: "Technical fixes can show up within weeks. Competitive searches usually take a few months. The monthly report shows you what’s moving." },
      { q: "What do you commit to?", a: "A set amount of work every month, delivered on time, with a report that shows exactly what changed. Google and ChatGPT decide the final order, so be careful with anyone who sells you a guaranteed position." },
      { q: "Will you use AI to write my articles?", a: "We use it for research and first drafts. A person edits every page, and you approve it. For medical topics, your doctor checks the facts." },
      { q: "Do you build websites too?", a: "Yes. If your current site is holding you back, we’ll tell you in the audit and quote for a new one separately." },
    ],
    formTitle: "Get a free search audit",
  },
  {
    slug: "online-clinic",
    name: "Online clinic",
    line: "Lets doctors see patients by video, with booking, payment and follow-up built in.",
    title: "Start an Online Clinic: Telemedicine Setup for Doctors",
    description: "Your own online clinic: website, booking, payments, video consults, prescriptions and WhatsApp follow-up under your own name, set up by Quotix.",
    h1: "Open an online clinic under your own name",
    lead: "Patients book, pay, meet you on video and get their prescription and follow-ups without you juggling five apps. It’s your clinic, your patients and your brand. We build it and keep it running.",
    doesTitle: "What your patients and staff get",
    does: [
      { t: "A site with your name on it", d: "Your qualifications, registration number, services and fees, on a domain you own." },
      { t: "Booking and payment", d: "Patients pick a slot and pay online. Money goes straight to your account." },
      { t: "Video consults", d: "One link that opens on any phone, with reminders so fewer people miss the call." },
      { t: "Prescriptions and records", d: "Prescriptions on your letterhead, filed with reports and notes for each patient." },
      { t: "Follow-up", d: "WhatsApp reminders for reviews and repeat visits, to patients who have agreed to them." },
    ],
    stepsTitle: "Setting it up",
    steps: [
      { t: "Map your practice", d: "Which consults suit video, which don’t, your fees and your hours." },
      { t: "Build", d: "Website, booking, payments, consult link and records, set up in accounts you own." },
      { t: "Trial run", d: "You and your staff go through it as patients, from booking to follow-up." },
      { t: "Open", d: "We’re on hand for your first consults, then maintain it every month." },
    ],
    faqs: [
      { q: "Can I consult online where I practise?", a: "Most countries allow it, each with its own rules on licensing, consent, records and prescribing. India, for example, has the Telemedicine Practice Guidelines, 2020. We build the steps your rules call for into the patient’s journey." },
      { q: "Who owns the patient data?", a: "You do. Accounts, records and the domain are in your clinic’s name, and you keep them if you stop working with us." },
      { q: "Do you take a share of my consultation fee?", a: "No. We charge a fixed fee for building and running the system. Nothing depends on how many patients you see." },
      { q: "Do you bring me patients?", a: "The online clinic is the system patients use. Getting found is separate work, which our SEO service and clinic plans cover." },
      { q: "I already have a clinic. Can this work alongside it?", a: "Yes. A good way to start is follow-ups and report reviews online, with first visits in person." },
    ],
    formTitle: "Talk through your online clinic",
  },
];

/** Pages under /ai-implementation */
export const AI_PAGES: Offer[] = [
  {
    slug: "ai-implementation/customer-support", name: "Customer support agents",
    line: "Answer, look up orders, fix common problems and pass the rest to your team.",
    title: "AI Customer Support Agents for Businesses",
    description: "AI support agents that answer customers on chat, email and WhatsApp, look up orders, solve common problems and hand the rest to your team with full context.",
    h1: "A support agent that solves the ticket, not just replies to it",
    lead: "Most support messages are the same few questions. The agent answers them on chat, email and WhatsApp at any hour, looks up the customer’s details and does the fix. Your team gets the conversations that need a person.",
    doesTitle: "What it does all day",
    does: [
      { t: "Answers from your own material", d: "Help articles, policies, past tickets and product details, in the language the customer writes in." },
      { t: "Looks things up", d: "Order status, bookings, invoices and account details, straight from your systems." },
      { t: "Takes action", d: "Reschedules, updates details, resends documents and starts returns, within the limits you set." },
      { t: "Hands over cleanly", d: "Upset customers and unusual cases go to a person, with a summary and a suggested reply." },
      { t: "Shows you patterns", d: "A weekly list of what customers asked about most and what’s causing repeat tickets." },
    ],
    stepsTitle: "Getting it live",
    steps: [
      { t: "Read your tickets", d: "We sort your past conversations to see what customers really ask." },
      { t: "Teach it the answers", d: "Your policies, your tone and your limits, tested against real past tickets." },
      { t: "Draft mode", d: "It writes replies and your team approves them, until you’re happy with the quality." },
      { t: "Switch it on", d: "It handles the common questions alone. We review the misses and keep improving it." },
    ],
    faqs: [
      { q: "Which channels does it cover?", a: "Website chat, email, WhatsApp, Instagram and most help desks, including Zendesk, Freshdesk and Intercom. One agent can cover several channels with the same knowledge." },
      { q: "Can it issue refunds?", a: "It can prepare them. You choose whether a person approves each one or it handles refunds under a set amount." },
      { q: "What languages does it speak?", a: "All major world languages. It replies in whichever one the customer uses." },
      { q: "What if it doesn’t know the answer?", a: "It says so and passes the conversation to your team. It’s set up not to guess." },
    ],
    formTitle: "See it answer your customers’ questions",
  },
  {
    slug: "ai-implementation/sales", name: "Sales agents",
    line: "Reply to every lead, qualify it, book the call and keep following up.",
    title: "AI Sales Agents for Lead Follow-Up and Booking",
    description: "AI sales agents that reply to new leads, ask qualifying questions, book calls, follow up on quotes and keep your CRM up to date. Built and run by Quotix.",
    h1: "Every lead answered, qualified and followed up",
    lead: "Leads go cold while people are busy. A sales agent replies as soon as one comes in, finds out what they need, books the call and keeps following up until there’s a yes or a no. Your salespeople spend their day talking to buyers.",
    doesTitle: "What it does for your pipeline",
    does: [
      { t: "Replies straight away", d: "From your website, ads, email or WhatsApp, with an answer to what they actually asked." },
      { t: "Qualifies", d: "Budget, timing, location or whatever matters to you, asked as part of a normal conversation." },
      { t: "Books the call", d: "It offers times from your calendar, sends the invite and reminds both sides." },
      { t: "Follows up", d: "On quotes, missed calls and quiet leads, with a message that refers to the last conversation." },
      { t: "Prepares your team", d: "Notes before each call, a summary after it, and a CRM that’s always up to date." },
    ],
    stepsTitle: "Getting it live",
    steps: [
      { t: "Trace your leads", d: "We follow recent leads from first message to sale and find where they drop." },
      { t: "Set the rules", d: "Who counts as qualified, what it may promise and when a person steps in." },
      { t: "Connect it", d: "Your forms, ad accounts, inbox, calendar and CRM." },
      { t: "Improve it", d: "We track replies, bookings and sales, and change what isn’t converting." },
    ],
    faqs: [
      { q: "Which CRMs does it work with?", a: "HubSpot, Salesforce, Zoho, Pipedrive and others with an API. If you run sales from a spreadsheet, it works with that too." },
      { q: "Does it replace my salespeople?", a: "It takes the first reply, the chasing and the data entry. Your team does the selling." },
      { q: "Can it follow up on old leads?", a: "Yes. It can work through past enquiries, restart the conversation and flag anyone who’s ready to talk. People who ask to stop are removed for good." },
      { q: "Will it sound like a robot?", a: "We write it in your voice, using your best past conversations. It says it’s an assistant, keeps messages short and passes people to you when they’re ready." },
    ],
    formTitle: "Show us where your leads go quiet",
  },
  {
    slug: "ai-implementation/operations", name: "Operations agents",
    line: "Process invoices, documents, records and reports without the copy and paste.",
    title: "AI Agents for Operations, Admin and Back Office",
    description: "AI agents for back-office work: invoices, document processing, data entry, records and daily reports. Connected to the tools your business already uses.",
    h1: "The paperwork gets done before you start work",
    lead: "Invoices, forms, records, reports. The work isn’t hard, there’s just always more of it. Operations agents read what comes in, enter it where it belongs, check it against your rules and flag the few that need you.",
    doesTitle: "Work it takes off your desk",
    does: [
      { t: "Invoices and bills", d: "Read, matched to the order, entered in your accounts and queued for payment approval." },
      { t: "Documents and forms", d: "Contracts, applications, IDs and reports read, checked for gaps and filed in the right place." },
      { t: "Records", d: "Customer, patient, stock or project records updated from emails, calls and forms." },
      { t: "Reports", d: "Sales, spend, stock and cash pulled together each morning, with what changed and why." },
      { t: "Chasing", d: "Missing documents, late payments and overdue tasks followed up until they’re closed." },
    ],
    stepsTitle: "Getting it live",
    steps: [
      { t: "Pick the process", d: "The one with the most hours, the clearest rules and the most copy and paste." },
      { t: "Test on past work", d: "We run it on documents you’ve already processed and compare the results." },
      { t: "Run side by side", d: "It works next to your current process until the numbers match." },
      { t: "Take over", d: "It handles the routine ones, and exceptions come to your team with the reason." },
    ],
    faqs: [
      { q: "Can it read scans and photos?", a: "Yes. Scanned PDFs, phone photos, handwriting and tables. Anything it can’t read clearly goes to a person." },
      { q: "Can it approve payments?", a: "No. It prepares everything and a person on your team approves." },
      { q: "Do we have to change our software?", a: "No. Agents work inside what you have. If a tool has no API, we find another way in or tell you before you spend anything." },
      { q: "How is this different from Zapier?", a: "Zapier moves data when it arrives in a fixed format. An agent can read a messy email, work out what it means and decide what to do next. We use both where they fit." },
    ],
    formTitle: "Send us the process you’re tired of",
  },
];

/** ALTRcare case study. Source: ChatGPT ranking check, 28 Oct 2026; Bing Webmaster Tools, 6 months to Oct 2026. */
export const CASE = {
  path: "/case-studies/altrcare",
  stats: [
    { n: "7 of 8", d: "ChatGPT answers named ALTRcare when asked for the best programs in its category" },
    { n: "5,800+", d: "citations in Bing’s AI answers in six months" },
    { n: "100+", d: "articles published, each answering a question patients ask" },
  ],
};

export const CLINIC_FAQS: Faq[] = [
  { q: "Do I need to be on camera?", a: "Yes. Patients trust the doctor they’ll actually see. You record short clips on your phone and we plan, edit, caption and post them. If footage misses the monthly date, that month’s reels move with it." },
  { q: "Who will you message on WhatsApp?", a: "Only your existing patients who have agreed to hear from your clinic: appointment reminders, follow-ups and recalls. You confirm that consent is in place before we switch it on." },
  { q: "How will I know it’s working?", a: "Your monthly report shows what we published, what changed in search and how many patients came back after a reminder." },
  { q: "Which clinics do you work with?", a: "Dermatology, dental, IVF, hair transplant and cosmetic clinics." },
  { q: "What is the commitment?", a: "Three months on any monthly plan, then month to month. The ₹17,000 setup is credited against your first month if you start a plan within 30 days." },
];

export const NAV = [...OFFERS.map(o => ({ href: `/${o.slug}`, label: o.slug === "seo" ? "SEO" : o.name })), { href: "/clinic-growth", label: "Clinic plans" }, { href: CASE.path, label: "Case study" }];
export const INTERESTS = [...OFFERS.map(o => o.name), "Clinic growth plan", "Something else"];

export function meta(path: string, title: string, description: string, image = { url: "/og.png", alt: "Quotix" }): Metadata {
  const full = path === "/" ? title : `${title} | Quotix`;
  return {
    title: { absolute: full }, description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "Quotix", url: path, title: full, description, images: [{ ...image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: full, description, images: [image.url] },
  };
}

export const faqLd = (faqs: Faq[]) => ({ "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
export const crumbLd = (name: string, path: string) => ({ "@type": "BreadcrumbList", itemListElement: [
  { "@type": "ListItem", position: 1, name: "Home", item: SITE.url }, { "@type": "ListItem", position: 2, name, item: SITE.url + path }] });
export const orgLd = { "@type": "Organization", "@id": SITE.url + "/#org", name: "Quotix", alternateName: "Quotix AI", url: SITE.url, email: SITE.email, logo: SITE.url + "/icon.svg", image: SITE.url + "/og.png",
  areaServed: "Worldwide", description: "Quotix builds and runs AI agents, WhatsApp bots, SEO and online clinics for businesses worldwide.",
  founder: { "@type": "Person", name: "Vishesh Gupta" } };
