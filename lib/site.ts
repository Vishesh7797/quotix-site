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
  proof: { t: string; d: string };
  fit: string[]; notFit: string[];
  faqs: Faq[]; formTitle: string;
};

export const OFFERS: Offer[] = [
  {
    slug: "whatsapp-bot",
    name: "WhatsApp bot",
    line: "Replies to enquiries, books appointments and sends reminders, day or night.",
    title: "WhatsApp Bot for Clinics and Small Businesses in India",
    description: "A WhatsApp bot that answers enquiries, asks the right questions, books appointments and sends reminders. Built, hosted and looked after by Quotix in Indore.",
    h1: "A WhatsApp bot that replies while you’re with a patient",
    lead: "People message three clinics and go with the one that answers. Your bot replies straight away, asks what they need, offers a time and hands the chat to your team when a person should take over.",
    doesTitle: "What it handles",
    does: [
      { t: "First replies", d: "Timings, location, services and prices, in the words you’ve approved. English, Hindi or a mix." },
      { t: "Sorting enquiries", d: "It asks two or three questions, so your team calls the people who are ready to book first." },
      { t: "Bookings", d: "It offers open slots, confirms the time and logs it in a Google Sheet your staff can already use." },
      { t: "Reminders", d: "Messages before the visit and follow-ups after it, for patients who have agreed to hear from you." },
      { t: "Handover", d: "Anything medical, urgent or unusual goes to a person, with the whole chat in front of them." },
    ],
    stepsTitle: "From first call to live bot",
    steps: [
      { t: "We read your real chats", d: "Twenty or thirty past enquiries show us what people ask and where they drop off." },
      { t: "You approve the script", d: "Every reply, price and handover rule, before anything is switched on." },
      { t: "Your team tests it", d: "You message it from your own phones and try to break it. We fix what you find." },
      { t: "It goes live and we watch it", d: "We host it, read the chats it struggled with and improve the answers." },
    ],
    proof: { t: "We rely on one ourselves", d: "ALTRcare, our own telehealth company, runs on a WhatsApp bot we built. It sends dose-day reminders, logs patients’ weight and counts calories from photos of their meals." },
    fit: ["You get enquiries on WhatsApp and reply late, or not at all", "You run ads that open a WhatsApp chat", "Your reception spends the day answering the same five questions"],
    notFit: ["You want to message people who never contacted you. We don’t build cold outreach bots"],
    faqs: [
      { q: "Will people know they’re talking to a bot?", a: "Yes. It introduces itself as your clinic’s assistant and offers a person whenever someone asks for one. That is also how you avoid complaints." },
      { q: "Can it give medical advice?", a: "No. It handles timings, prices, bookings and reminders. Symptoms and treatment questions go to your team." },
      { q: "Do I need a new WhatsApp number?", a: "It depends on how your current number is set up. We check this on the first call and tell you before any work starts." },
      { q: "Does WhatsApp charge for messages?", a: "On the official WhatsApp Business Platform, Meta charges for some types of message. We recommend that route for customer-facing bots, and you pay Meta’s charges at cost." },
      { q: "What does it cost?", a: "There’s a one-time build fee and a monthly fee for hosting and changes. You get both in writing after the demo, before you commit." },
    ],
    formTitle: "See a bot built around your enquiries",
  },
  {
    slug: "seo",
    name: "SEO and AI search",
    line: "Shows up when people ask Google, Maps or ChatGPT for a business like yours.",
    title: "SEO and AI Search Services (GEO) for Indian Businesses",
    description: "SEO that covers Google, Google Maps and AI answers from ChatGPT and Gemini. Technical fixes, useful pages and a plain monthly report from Quotix, Indore.",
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
    proof: { t: "Tested on our own company first", d: "We’ve published more than 100 articles for ALTRcare, our telehealth company. Bing’s AI answers cited it over 5,800 times in the six months to October 2026." },
    fit: ["Customers search before they choose someone like you", "You can wait months, not days, for results", "You’ll spend a little time checking what we write"],
    notFit: ["You need enquiries this week. Ads will do that faster", "You want a guaranteed first position. Nobody can honestly sell you that"],
    faqs: [
      { q: "What is GEO, and is it different from SEO?", a: "GEO stands for generative engine optimisation: helping AI assistants find, understand and cite you. Most of it is good SEO, plus clearer facts and structured data. We do both together." },
      { q: "How long does SEO take?", a: "Technical fixes can show up within weeks. Rankings for competitive searches usually take several months, and some never move. The monthly report shows you which is which." },
      { q: "Do you guarantee rankings?", a: "No. Google and AI companies decide what they show. We commit to the work and to showing you what changed." },
      { q: "Will you use AI to write my articles?", a: "We use it for research and first drafts. A person edits every page, and you approve it. For medical topics, your doctor checks the facts." },
      { q: "Do you build websites too?", a: "Yes. If your current site is holding you back, we’ll tell you in the audit and quote for a new one separately." },
    ],
    formTitle: "Get a free search audit",
  },
  {
    slug: "ai-implementation",
    name: "AI implementation",
    line: "Takes one repetitive job off your team and builds a tool that does it.",
    title: "AI Implementation Services for Small Businesses in India",
    description: "We find the repetitive work in your business, build an AI tool that does it inside the apps you already use, and stay on to run it. Quotix, Indore.",
    h1: "Hand your most repetitive job to AI, and keep a person in charge",
    lead: "Most businesses don’t need an AI strategy. They need the invoices typed in, the leads followed up and the reports finished by Monday. We pick one of those jobs, build something that does it and prove it works before we touch the next.",
    doesTitle: "Jobs we take on",
    does: [
      { t: "Lead follow-up", d: "New enquiries logged, sorted and answered, with a nudge when nobody has called back." },
      { t: "Documents", d: "Invoices, reports and forms read, checked and entered into your sheet or software." },
      { t: "Call and meeting notes", d: "Summaries and next steps saved to the right customer’s record." },
      { t: "Answers for your team", d: "An assistant that knows your price list, policies and past work." },
      { t: "Daily numbers", d: "Sales, ads and payments pulled into one short message each morning." },
    ],
    stepsTitle: "One job at a time",
    steps: [
      { t: "Find the job", d: "We look at a normal week with you and pick the task with the most hours and the least judgement." },
      { t: "Build a small version", d: "It runs next to your current process, so nothing breaks while we test." },
      { t: "Compare", d: "You see where it got things right, where it didn’t and how much time it saved." },
      { t: "Switch over, or stop", d: "If it isn’t worth keeping, we say so. If it is, we run it and look for the next job." },
    ],
    proof: { t: "It’s how we run a company", d: "ALTRcare is a small team in Indore. Lead tracking, patient documents, consult notes and daily reports all run on tools we built." },
    fit: ["Someone on your team copies data between apps every day", "The work follows rules you could explain to a new hire", "You already use Sheets, WhatsApp, Gmail or a CRM"],
    notFit: ["You want AI to make medical, legal or credit decisions alone", "The process changes every week. Fix that first, then automate it"],
    faqs: [
      { q: "Which tools do you work with?", a: "Google Workspace, WhatsApp, Razorpay, Meta and Google Ads, common CRMs and most software with an API. We build with models such as Claude, GPT and Gemini, and choose on cost and accuracy." },
      { q: "Is my data safe?", a: "We agree in writing what the tool can see, where data is stored and who has access. It gets access only to what the job needs." },
      { q: "What happens when the AI is wrong?", a: "It will be, sometimes. Anything involving money, customers or health waits for a person’s approval, and every action is logged so you can trace it." },
      { q: "Will this replace my staff?", a: "It usually takes over the typing, chasing and copying, so the same people can spend their time on customers." },
      { q: "What are the running costs?", a: "AI models charge for use. We estimate the monthly cost before building and set a spending limit." },
    ],
    formTitle: "Tell us the job you’d hand over first",
  },
  {
    slug: "online-clinic",
    name: "Online clinic",
    line: "Lets doctors see patients by video, with booking, payment and follow-up joined up.",
    title: "Start an Online Clinic: Telemedicine Setup for Doctors in India",
    description: "Your own online clinic: website, booking, payments, video consults, prescriptions and WhatsApp follow-up under your name. Set up for doctors in India by Quotix.",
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
    proof: { t: "We’ve built and run one", d: "ALTRcare is our doctor-led online clinic. Booking, video consults, prescriptions, payments and WhatsApp follow-up run on systems we built, and we use them with patients every day." },
    fit: ["You’re a registered doctor who already gets calls from outside your city", "Many of your visits are follow-ups or report reviews", "You want your own patients, not a listing on someone else’s app"],
    notFit: ["Your work needs a physical examination every time", "You run a weight-loss clinic. We operate one, so we don’t take competitors"],
    faqs: [
      { q: "Is online consultation legal in India?", a: "Yes. Registered medical practitioners can consult remotely under the Telemedicine Practice Guidelines, 2020. They cover consent, identification, records and which medicines can be prescribed. You decide whether a patient is suitable for a video consult." },
      { q: "Who owns the patient data?", a: "You do. Accounts, records and the domain are in your clinic’s name, and you keep them if you stop working with us." },
      { q: "Do you take a share of my consultation fee?", a: "No. We charge a fixed fee for building and running the system. Nothing depends on how many patients you see." },
      { q: "Do you bring me patients?", a: "The online clinic is the system patients use. Getting found is separate work, which our SEO service and clinic plans cover." },
      { q: "I already have a clinic. Can this work alongside it?", a: "Yes. Many doctors would start with follow-ups and report reviews online, and keep first visits in person." },
    ],
    formTitle: "Talk through your online clinic",
  },
];

export const CLINIC_FAQS: Faq[] = [
  { q: "Do I need to be on camera?", a: "Yes. Patients trust the doctor they’ll actually see. You record short clips on your phone and we plan, edit, caption and post them. If footage misses the monthly date, that month’s reels move with it." },
  { q: "Who will you message on WhatsApp?", a: "Only your existing patients who have agreed to hear from your clinic: appointment reminders, follow-ups and recalls. You confirm that consent is in place before we switch it on." },
  { q: "Do you guarantee rankings or new patients?", a: "No. We set your clinic up to be found and keep it updated. Your monthly report shows what changed." },
  { q: "Which clinics do you work with?", a: "Dermatology, dental, IVF, hair transplant and cosmetic clinics, starting in Indore. We don’t take weight-loss clinics." },
  { q: "What is the commitment?", a: "Three months on any monthly plan, then month to month. The ₹17,000 setup is credited against your first month if you start a plan within 30 days." },
];

export const NAV = [...OFFERS.map(o => ({ href: `/${o.slug}`, label: o.slug === "seo" ? "SEO" : o.name })), { href: "/clinic-growth", label: "Clinic plans" }];
export const INTERESTS = [...OFFERS.map(o => o.name), "Clinic growth plan", "Something else"];

export function meta(path: string, title: string, description: string): Metadata {
  const full = path === "/" ? title : `${title} | Quotix`;
  return {
    title: { absolute: full }, description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_IN", siteName: "Quotix", url: path, title: full, description, images: [{ url: "/og.png", width: 1200, height: 630, alt: "Quotix" }] },
    twitter: { card: "summary_large_image", title: full, description, images: ["/og.png"] },
  };
}

export const faqLd = (faqs: Faq[]) => ({ "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
export const crumbLd = (name: string, path: string) => ({ "@type": "BreadcrumbList", itemListElement: [
  { "@type": "ListItem", position: 1, name: "Home", item: SITE.url }, { "@type": "ListItem", position: 2, name, item: SITE.url + path }] });
export const orgLd = { "@type": "ProfessionalService", "@id": SITE.url + "/#org", name: "Quotix", alternateName: "Quotix AI", url: SITE.url, email: SITE.email, logo: SITE.url + "/icon.svg", image: SITE.url + "/og.png",
  address: { "@type": "PostalAddress", addressLocality: "Indore", addressRegion: "Madhya Pradesh", addressCountry: "IN" }, areaServed: { "@type": "Country", name: "India" },
  founder: { "@type": "Person", name: "Vishesh Gupta" } };
