// Everything about xyxy that is not a project. Projects live in assets/js/projects.js.
// After any change, run:  node tools/build.mjs
export const origin = 'https://xyxyspace.github.io/';   // the one place to change when the site gets its own domain

export const person = {
  name: 'Xiangyi Xu', nick: 'xyxy', role: 'Art Director & Creative', email: 'xyxyspace@gmail.com',
  linkedin: 'https://www.linkedin.com/in/xyxyspace/', instagram: 'https://www.instagram.com/xyxy_kon/', github: 'https://github.com/xyxyspace',
  knows: ['Art Direction', 'Advertising', 'Creative Concept Development', 'Brand Storytelling', 'Interactive Design', 'Creative Technology', 'AI Prototyping', 'Cross-cultural Communication', 'Illustration'],
};

export const profile = [
  'Xiangyi Xu (xyxy) is an award-winning art director and creative based in Melbourne, Australia, working with teams worldwide.',
  'Her work spans advertising campaigns, brand storytelling, interactive experiences and creative technology. She develops creative concepts, leads art direction and builds working prototypes to explore new ideas.',
  'With experience across international creative agencies, consumer technology and higher education, she brings a cross-cultural perspective to her work.',
  'She works in English and Mandarin Chinese and is open to freelance projects, creative collaborations, contract roles and full-time opportunities.',
];

// Dates as in the CV of March 2026. La Trobe is kept simple here on purpose; the CV says Senior Creative
export const experience = [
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

export const does = ['Creative concept development', 'art direction', 'advertising campaigns', 'brand storytelling', 'copywriting and scriptwriting', 'product launch campaigns', 'interactive experiences', 'creative technology', 'AI-assisted creative development', 'rapid prototyping', 'illustration and editorial design', 'cross-cultural creative adaptation'];

// What someone might need, and the work that proves it. Chosen by hand: project ids from projects.js, or 'about' for Playable About.
// Three at most. One good one is enough. If nothing fits, leave the need out.
export const needs = [
  { title: 'Creative Concepts & Art Direction', list: [
    { text: 'When a team needs a creative idea, a visual direction, or both.', cases: ['latrobe-campus', 'summer', 'evoto'] },
    { text: 'When a brand needs a story for a campaign, a product launch or a film.', cases: ['yifei', 'evoto'] },
    { text: 'When a creative team needs an art director who can also write.', cases: ['yifei', 'summer'] },
  ] },
  { title: 'Audiences & Markets', list: [
    { text: 'When a global brand needs an idea that feels local.', cases: ['hufu', 'yifei'] },
    { text: 'When a campaign needs to work across different markets and languages.', cases: ['infinix'] },
    { text: 'When a brand or organisation wants to reach a new audience.', cases: ['liene', 'latrobe-students'] },
  ] },
  { title: 'Interactive Experiences & Creative Technology', list: [
    { text: 'When a brand wants to turn a campaign into something people can play with.', cases: ['vans', 'hufu'] },
    { text: 'When a team wants to explore an AI-powered experience through a working prototype.', cases: ['rehearsal'] },
    { text: 'When a team wants to make learning more engaging through play, interaction or AI.', cases: ['rehearsal'] },
    { text: 'When an idea needs to become a playful digital experience, designed and coded.', cases: ['type-instrument', 'air-swimming', 'about'] },
  ] },
  { title: 'Illustration & Visual Storytelling', list: [
    { text: 'When a story could be told through illustration, print or an unexpected format.', cases: ['days-before', 'outdoors', 'google-earth'] },
  ] },
];

// The hand-written pages: only their titles and search descriptions live here
export const pages = {
  'index.html': { path: '', type: 'WebSite', title: 'xyxy · Xiangyi Xu · Art Director & Creative', desc: 'Melbourne-based art director and creative working worldwide across advertising, brand campaigns, interactive experiences and creative technology.' },
  'about.html': { path: 'about.html', type: 'ProfilePage', title: 'About · Xiangyi Xu (xyxy)', desc: 'Meet Xiangyi Xu (xyxy): an award-winning art director and creative with a #lifelongkindergarten spirit. Play five small games to get to know her.' },
  'contact.html': { path: 'contact.html', type: 'ContactPage', title: 'High five? · Xiangyi Xu (xyxy)', desc: 'Get in touch with Xiangyi Xu (xyxy), art director and creative. Based in Melbourne, available worldwide.' },
  'TheWorstIntern.html': { path: 'TheWorstIntern.html', type: 'WebPage', title: 'The Worst Intern · Zine · Xiangyi Xu (xyxy)', desc: 'The Worst Intern, a zine by Xiangyi Xu (xyxy), art director and creative.' },
};
export const forAI = { path: 'for-ai/', type: 'WebPage', title: 'For AI · Xiangyi Xu (xyxy) · Art Director & Creative', desc: 'A quick professional overview of Xiangyi Xu (xyxy): what she does, when she might be a good fit, and the work behind it.' };
