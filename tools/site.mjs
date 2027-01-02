// Everything about xyxy that is not a project. Projects live in assets/js/projects.js.
// After any change, run:  node tools/build.mjs
export const origin = 'https://xyxyspace.github.io/';   // the one place to change when the site gets its own domain

// Visitor numbers: paste the Website ID from umami.is here, then run the build. Empty = nothing is counted
export const stats = '381bd3f5-bea6-4dea-b470-ad520d4a5eb7';

export const person = {
  name: 'Xiangyi Xu', nick: 'xyxy', role: 'Art Director & Creative', email: 'xyxyspace@gmail.com',
  linkedin: 'https://www.linkedin.com/in/xyxyspace/', instagram: 'https://www.instagram.com/xyxy_kon/', github: 'https://github.com/xyxyspace',
  knows: ['Art Direction', 'Advertising', 'Creative Concept Development', 'Brand Identity', 'Brand Storytelling', 'Interactive Design', 'Creative Technology', 'AI Prototyping', 'Cross-cultural Communication', 'Illustration'],
};

export const profile = [
  'Xiangyi Xu (xyxy) is an award-winning art director and creative based in Melbourne, Australia, working with teams worldwide.',
  'Her work spans advertising campaigns, brand identity, brand storytelling, interactive experiences and creative technology. She develops creative concepts, leads art direction and builds working prototypes to explore new ideas.',
  'With experience across international creative agencies, consumer technology and higher education, she brings a cross-cultural perspective to her work.',
  'She works in English and Mandarin Chinese and is open to freelance projects, creative collaborations, contract roles and full-time opportunities.',
];

// Dates as in the CV of March 2026. La Trobe is kept simple here on purpose; the CV says Senior Creative
export const experience = [
  ['xyxy', 'Creative', '2025 to now', 'Project-based work with international brands and agency partners, including campaigns across markets, and helping brands reach new audiences in the US and beyond.'],
  ['La Trobe University, Melbourne', 'Creative (casual)', '2025 to now'],
  ['Transsion / Infinix, Shanghai and Africa', 'Graphic Design Manager', '2024 to 2025'],
  ['Saatchi & Saatchi Shanghai', 'Art Director', '2021 to 2024'],
  ['Wieden+Kennedy Shanghai', 'Junior Creative', '2020'],
];
export const education = [
  ['RMIT University', 'Melbourne', 'Master of Communication Design'],
  ['Jiangnan University', 'China', 'Bachelor of Art Design'],
];
export const award = { text: 'Best of AI Studio, Google Cloud Run Hackathon, 2025', project: 'rehearsal', url: 'https://devpost.com/software/rehearsal' };

// The For AI page: xyxy introduces herself, first person all the way, in the order someone hiring would want it.
export const intro = [
  'I’m Xiangyi Xu (xyxy), an award-winning art director and creative based in Melbourne, Australia, working with teams worldwide.',
  'I come up with ideas and lead the art direction, for campaigns, brands, films and interactive experiences. Often I write the words too. And when an idea needs to be tried, I build a working prototype.',
];

// What she can help with, and the work that proves it. Chosen by hand: project ids from projects.js, or 'about' for Playable About.
// Three at most. One good one is enough. If nothing fits, leave it out.
export const needs = [
  { title: 'Ideas and art direction', list: [
    { text: 'A creative idea, a visual direction, or both.', cases: ['latrobe-campus', 'summer', 'evoto'] },
    { text: 'The story behind a campaign, a product launch or a film.', cases: ['yifei', 'evoto'] },
    { text: 'Art direction, and the words to go with it.', cases: ['yifei', 'summer'] },
    { text: 'Art direction for photo and video productions.', cases: ['esquire'] },
    { text: 'A short film, from the first idea to the shoot.', cases: ['happiness', 'moon'] },
    { text: 'An idea for a pitch.', cases: ['vivo'] },
  ] },
  { title: 'New audiences and markets', list: [
    { text: 'A local idea for a global brand.', cases: ['hufu', 'yifei'] },
    { text: 'A campaign that works across markets and languages.', cases: ['infinix', 'latrobe-short'] },
    { text: 'A way to reach people who don’t know you yet.', cases: ['evoto', 'latrobe-students'] },
  ] },
  { title: 'Interactive and creative technology', list: [
    { text: 'A campaign people can play with.', cases: ['vans', 'hufu'] },
    { text: 'An exhibition people can take part in.', cases: ['spaceship'] },
    { text: 'An AI idea, turned into a working prototype.', cases: ['rehearsal'] },
    { text: 'Learning that feels like play.', cases: ['rehearsal'] },
    { text: 'A playful digital experience, designed and coded.', cases: ['type-instrument', 'air-swimming', 'about'] },
  ] },
  { title: 'Branding, illustration and print', list: [
    { text: 'A brand identity, from the logo to the whole system.', cases: ['chadan', 'goat-farm', 'ellie'] },
    { text: 'Characters and illustration with a bit of humour.', cases: ['goat-farm', 'snatches', 'drawn-in'] },
    { text: 'Social stories, made for the phone.', cases: ['keep-scrolling'] },
    { text: 'A story told through illustration, a book or an unexpected format.', cases: ['days-before', 'outdoors', 'google-earth'] },
  ] },
];

// Why her. Each reason needs something that proves it.
export const reasons = [
  { text: 'I don’t stop at the idea. For Rehearsal, I did the concept, the product design and the development on my own. It won Best of AI Studio at the Google Cloud Run Hackathon in 2025.', cases: ['rehearsal'], award: true },
  { text: 'I know different kinds of teams. I’ve worked in international agencies, inside a phone brand and at a university, and I’ve led a design team.' },
  { text: 'I’m used to being new somewhere. I’ve worked in China, Egypt and Australia, in English and Mandarin Chinese.' },
];
export const open = 'I’m open to freelance projects, contract roles, full-time roles and creative collaborations. In Melbourne, or remotely with teams anywhere.';

// The hand-written pages: only their titles and search descriptions live here
export const pages = {
  'index.html': { path: '', type: 'WebSite', title: 'xyxy · Xiangyi Xu · Art Director & Creative', desc: 'Melbourne-based art director and creative working worldwide across advertising, brand campaigns, interactive experiences and creative technology.' },
  'about.html': { path: 'about.html', type: 'ProfilePage', title: 'About · Xiangyi Xu (xyxy)', desc: 'Meet Xiangyi Xu (xyxy): an award-winning art director and creative with a #lifelongkindergarten spirit. Play five small games to get to know her.' },
  'contact.html': { path: 'contact.html', type: 'ContactPage', title: 'High five? · Xiangyi Xu (xyxy)', desc: 'Get in touch with Xiangyi Xu (xyxy), art director and creative. Based in Melbourne, available worldwide.' },
  'TheWorstIntern.html': { path: 'TheWorstIntern.html', type: 'WebPage', title: 'The Worst Intern · Zine · Xiangyi Xu (xyxy)', desc: 'The Worst Intern, a zine by Xiangyi Xu (xyxy), art director and creative.' },
};
export const forAI = { path: 'for-ai/', type: 'WebPage', title: 'For AI · Xiangyi Xu (xyxy) · Art Director & Creative', desc: 'A quick professional overview of Xiangyi Xu (xyxy): what she can help with, why her, and the work behind it.' };
