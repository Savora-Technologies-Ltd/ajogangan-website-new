/**
 * All homepage copy lives here. Edit the text between the quotes and save.
 * Lines marked TODO need a decision from the AjoGangan team before launch.
 */

export const site = {
  name: "AjoGangan",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://ajogangan.com",
  title: "AjoGangan: organise your Ajo with confidence",
  description:
    "AjoGangan helps Nigerians organise Ajo by keeping contributions, payouts and records in one place, so every member stays informed.",
  company: "Savora Technologies Limited",
  phone: "+234 809 994 5679",
  address:
    "3rd floor, Top Notch Plaza, KM 23 Lekki – Epe Expy, Abraham Adesanya, Eti-Osa, Lagos",
  email: "support@savoratechnologiesltd.com",
  gtmId: "GTM-PM596XDL",
  stores: {
    google: "https://play.google.com/store/apps/details?id=com.sovora.ajo_app",
    apple: "https://apps.apple.com/us/app/ajooplus/id6788364897",
  },
  /** Where the download QR code leads. Managed on appy.to, not by this site. */
  qrLink: "https://appy.to/ekac5",
};

export const nav = [
  { label: "About", href: "/about/" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Insights", href: "/insights/" },
  { label: "Contact", href: "/contact-us/" },
];

export const hero = {
  label: "Every Ajo begins with trust.",
  headline: ["Our people.", "Our Ajo.", "Better Organised."],
  text: "AjoGangan helps you organise your Ajo with confidence by keeping contributions, payouts, and records in one place, ensuring every member stays informed and every organiser stays in control.",
  download: "Download App",
  waitlist: "Join the Waitlist",
  sceneDescription:
    "Ten members of an example Ajo. Each pays ₦10,000 into one pot of ₦100,000, and Amaka receives this round.",
  pot: { label: "In the pot", turn: "Amaka receives this round", note: "Example group" },
};

export const problem = {
  headline: ["Trust brings people together.", "Organisation keeps them together."],
  text: "Every successful Ajo starts with people who trust each other, but as the group grows, so do the challenges. People forget payment dates, contribution records get mixed up, and organisers spend endless time chasing members.",
  notebook: {
    title: "January Ajo",
    lines: [
      { text: "Amaka 10k", mark: "paid? ask again" },
      { text: "Bayo 10k", mark: "paid (cash)" },
      { text: "Chidi", mark: "says Friday" },
      { text: "Dayo 10k", mark: "or was it 5k" },
    ],
    footnote: "whose turn is it??",
  },
  record: {
    title: "January round",
    status: "3 of 4 paid",
    rows: [
      { name: "Amaka", amount: "₦10,000", state: "Paid" },
      { name: "Bayo", amount: "₦10,000", state: "Paid" },
      { name: "Chidi", amount: "₦10,000", state: "Due Friday" },
      { name: "Dayo", amount: "₦10,000", state: "Paid" },
    ],
    footnote: "Amaka receives this round",
  },
  exampleNote: "Example records",
  pairs: [
    { before: "Manual record keeping", after: "One organised record of every contribution." },
    { before: "Disputes over payouts", after: "Clear payment history and payout tracking." },
    { before: "Missed contributions", after: "Everyone stays informed throughout the savings cycle." },
    { before: "Lack of transparency", after: "Transparent contribution records for every member." },
  ],
};

export const round = {
  headline: "How a round works",
  text: "Ten members. ₦10,000 each. One pot of ₦100,000 that goes to a different member every round.",
  exampleNote: "Example group. Names and amounts are for illustration.",
  members: ["Amaka", "Bayo", "Chidi", "Dayo", "Efe", "Funmi", "Gozie", "Halima", "Ife", "Jide"],
  contribution: 10000,
  organiserQuestion: "Your organiser",
  organiserOptions: { slot: "Takes a slot", manage: "Only manages" },
  rules: [
    { title: "Everyone contributes, every round", text: "The member receiving the payout pays in too, so the pot is always complete." },
    { title: "The payout waits for the last person", text: "If someone has not paid when the payout is due, it is held until they do." },
    { title: "Organisers choose their role", text: "An organiser can take a slot like any other member, or just manage the group." },
    { title: "Once it starts, it finishes", text: "A group cannot be cancelled after it has started, so every member gets their turn." },
  ],
};

export const products = {
  headline: ["One Platform.", "Different Ways to Save."],
  text: "Whether you’re saving with others or working towards your own goals, AjoGangan gives you the flexibility to save your way.",
  group: { name: "Group Savings", text: "Create or join trusted savings circles and manage contributions with confidence." },
  // TODO: "earn up to 16% per annum" is left out until the rate and terms are confirmed.
  ajou: { name: "My AjoU", text: "Save automatically daily, weekly or monthly." },
  target: { name: "Target Savings", text: "Set a goal, stay consistent and watch your savings grow towards what matters most." },
  safelock: { name: "SafeLock", text: "Lock away money for a chosen period and avoid the temptation to spend before you’re ready." },
};

export const audiences = {
  headline: "Built for Everyone",
  text: "No matter how you save, AjoGangan is built around the people who make Ajo work.",
  items: [
    { name: "Members", text: "Stay updated on every contribution and payout. Know where you stand at every stage.", example: { title: "Your place in the circle", rows: [["Your payout turn", "4th of 10"], ["Paid so far", "3 of 10 rounds"], ["Next contribution", "₦10,000"]] } },
    { name: "Organisers", text: "Manage members, track contributions and keep accurate records without the stress.", example: { title: "This round at a glance", rows: [["Paid", "9 members"], ["Still to pay", "1 member"], ["Payout", "Waiting"]] } },
    { name: "Friends & Families", text: "Save towards shared goals together with confidence.", example: { title: "Family December Ajo", rows: [["Members", "6"], ["Each contributes", "₦20,000"], ["Each payout", "₦120,000"]] } },
    { name: "Market Associations", text: "Bring transparency and organisation to community savings groups.", example: { title: "Fabric Traders", rows: [["Members", "20"], ["Each week", "₦5,000"], ["Weekly payout", "₦100,000"]] } },
    { name: "Cooperatives & Communities", text: "Keep everyone connected with one organised record of every contribution.", example: { title: "Community record", rows: [["Rounds finished", "8 of 12"], ["Payouts made", "8"], ["Turns to come", "4"]] } },
  ],
};

/** TODO: add the real screenshots to public/screens and set `image` to the file name without its ending. Until then a marked empty frame shows, so do not publish. */
export type Screen = { name: string; shows: string; image?: string };

export const appScreens = {
  headline: ["See it", "in the app."],
  text: "Your circle, your contributions and your payouts, on your phone.",
  items: [
    { title: "See whose turn is next", text: "Every member and every payout date, in one place.", screen: { name: "Savings circle", shows: "Members, payout order and the current round" } },
    { title: "Know who has paid", text: "No more chasing messages or checking a notebook.", screen: { name: "Contribution record", shows: "Who has paid, with dates and amounts" } },
    { title: "Follow every payout", text: "See when it was sent and who received it.", screen: { name: "Payout received", shows: "The payout, or the wallet after it arrives" } },
    { title: "Save for yourself too", text: "Set a goal and watch it grow.", screen: { name: "Target Savings", shows: "One personal goal and its progress" } },
  ] as { title: string; text: string; screen: Screen }[],
};

export const walkthrough = {
  headline: ["From first invite", "to payout."],
  items: [
    { title: "Create a circle", text: "Set the amount, how often everyone pays and the payout order.", screen: { name: "Create a circle", shows: "Amount, frequency and payout order" } },
    { title: "Invite your people", text: "Send a private link or code to the people you trust.", screen: { name: "Invite members", shows: "The invitation link or code" } },
    { title: "Contribute", text: "Pay from your wallet when each contribution is due.", screen: { name: "Contribute", shows: "Paying a contribution from the wallet" } },
    { title: "Get your payout", text: "When your turn comes, the pot goes to your wallet.", screen: { name: "Your payout", shows: "The payout arriving in the wallet" } },
  ] as { title: string; text: string; screen: Screen }[],
};

export const security = {
  headline: "Your security is our priority.",
  items: [
    // Identity checks here and in the FAQ follow section 4.2 of the terms. Keep them in step.
    { title: "Verified members", text: "Members verify their BVN or NIN and take a selfie before their full wallet is activated. High-value circles need extra checks, including a government photo ID and a live face check." },
    { title: "Encrypted transactions", text: "All payments and financial data are protected using industry-standard encryption to keep your information safe." },
    { title: "Fraud monitoring", text: "Advanced monitoring systems help detect and prevent suspicious activity across the platform." },
  ],
};

export const faq = {
  headline: "Get to know AjoGangan",
  items: [
    {
      q: "Is my money safe?",
      // TODO: add the bank partner once confirmed. The live FAQ says Providus Bank, the app image shows Wema Bank.
      a: "Members verify their BVN or NIN and take a selfie before their full wallet is activated, and high-value circles need extra checks. Payments and financial data are encrypted, and monitoring systems help detect suspicious activity. AjoGangan provides the tools to organise and manage your savings experience.",
    },
    { q: "Can I create my own Ajo group?", a: "Yes. You can create your own savings circle, invite members and manage contributions from one place." },
    { q: "Can I save by myself?", a: "Absolutely. Alongside your Ajo, you can also use Target Savings and SafeLock to save towards your personal goals." },
    { q: "Can everyone see contribution records?", a: "Members can view the information relevant to their savings circle, helping everyone stay informed and reducing misunderstandings." },
    { q: "Why use AjoGangan instead of managing Ajo manually?", a: "Because keeping records, tracking payments and following up with members becomes harder as groups grow. AjoGangan helps organise everything in one place, making Ajo easier to manage while preserving the trust it’s built on." },
  ],
};

export const closing = {
  headline: ["Save together.", "Save for yourself."],
  text: "Helping Nigerians organise Ajo, build better saving habits and achieve their goals, one contribution at a time.",
  qr: "Scan with your phone camera to get the app.",
};

export const footer = {
  tagline: "Trust, Security, Simplicity.",
  links: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about/" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "FAQ", href: "/#faq" },
    { label: "Insights", href: "/insights/" },
    { label: "Contact", href: "/contact-us/" },
    { label: "Privacy Policy", href: "/privacy-policy/" },
    { label: "Terms & Conditions", href: "/terms-conditions/" },
  ],
};

export const waitlist = {
  title: "Join the waitlist",
  text: "Get early access to new and exclusive features.",
  success: "You’re on the waitlist. We’ll be in touch.",
  failure: "We couldn’t save your details, so you are not on the list yet. Please try again shortly or call us.",
};

export const about = {
  headline: "Bringing Traditional Savings Into the Digital Age",
  text: [
    "For generations, Ajo has helped communities across Nigeria save money together, support one another, and achieve important financial goals.",
    "AjoGangan brings this trusted tradition into the digital world, making group savings simpler, more transparent, and more secure.",
  ],
  vision: { title: "Our vision", text: "To become the most trusted digital platform for group savings across Africa." },
  mission: { title: "Our mission", text: "To empower people to save together more easily and more securely by combining trusted financial traditions with modern technology." },
  why: {
    title: "Why we built AjoGangan",
    text: "Traditional Ajo systems have supported families, traders, professionals, and communities for decades. However, they can sometimes face challenges. Here is what we do about each one.",
  },
};

export const insights = {
  headline: "Insights",
  text: "Guides to Ajo and saving together.",
};

export const contact = {
  headline: "Get in touch",
  text: "For general enquiries, please fill out the form.",
  direct: "Contact us directly",
  // TODO: confirm these reasons. The live site only had "Reason 1 / 2 / 3".
  reasons: ["Support", "Starting a group", "Partnership", "Other"],
  success: "Thank you. Your message has been sent.",
  failure: "We couldn’t send your message. Please try again shortly, or call us on +234 809 994 5679.",
};

export const notFound = {
  headline: "We can’t find that page",
  text: "It may have moved. These pages might help.",
};
