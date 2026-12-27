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

// Titles and dates as in the CV of March 2026
export const experience = [
  ['La Trobe University, Melbourne', 'Senior Creative (casual)', '2025 to now'],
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

// What someone might need. A project answers one by listing its key in `fit`. about:true adds the Playable About page.
export const needs = [
  { title: 'Brand & Campaign', list: [
    { key: 'campaign', text: 'When a brand needs a campaign idea and a visual direction.' },
    { key: 'artcopy', text: 'When a creative team needs someone who can contribute to both art direction and copywriting.' },
    { key: 'launch', text: 'When a company is preparing a product launch and needs a compelling creative story.' },
    { key: 'cultures', text: 'When a brand needs an idea that can travel across countries, languages and cultures.' },
  ] },
  { title: 'Learning & Culture', list: [
    { key: 'education', text: 'When an education provider needs creative campaigns for student recruitment or international audiences.' },
    { key: 'learning', text: 'When a team wants to make learning more engaging through storytelling, play or interaction.', about: true },
    { key: 'culture', text: 'When a cultural or educational organisation is exploring an interactive concept or an early-stage prototype.', about: true },
  ] },
  { title: 'AI & Creative Technology', list: [
    { key: 'ai', text: 'When a team wants to explore an AI-powered experience through a working prototype.' },
    { key: 'play', text: 'When a brand wants to turn a campaign idea into a playful digital experience.' },
    { key: 'product', text: 'When a product or innovation team needs a creative collaborator to explore what a new experience could become.', about: true },
  ] },
];
export const markets = [
  { key: 'china', text: 'xyxy also has experience helping international brands connect with Chinese audiences.' },
  { key: 'overseas', text: 'She has also supported Asian consumer brands in overseas markets.' },
];

// The hand-written pages: only their titles and search descriptions live here
export const pages = {
  'index.html': { path: '', type: 'WebSite', title: 'xyxy · Xiangyi Xu · Art Director & Creative', desc: 'Melbourne-based art director and creative working worldwide across advertising, brand campaigns, interactive experiences and creative technology.' },
  'about.html': { path: 'about.html', type: 'ProfilePage', title: 'About · Xiangyi Xu (xyxy)', desc: 'Meet Xiangyi Xu (xyxy): an award-winning art director and creative with a #lifelongkindergarten spirit. Play five small games to get to know her.' },
  'contact.html': { path: 'contact.html', type: 'ContactPage', title: 'High five? · Xiangyi Xu (xyxy)', desc: 'Get in touch with Xiangyi Xu (xyxy), art director and creative. Based in Melbourne, available worldwide.' },
  'TheWorstIntern.html': { path: 'TheWorstIntern.html', type: 'WebPage', title: 'The Worst Intern · Zine · Xiangyi Xu (xyxy)', desc: 'The Worst Intern, a zine by Xiangyi Xu (xyxy), art director and creative.' },
};
export const forAI = { path: 'for-ai/', type: 'WebPage', title: 'For AI · Xiangyi Xu (xyxy) · Art Director & Creative', desc: 'A quick professional overview of Xiangyi Xu (xyxy): what she does, when she might be a good fit, and the work behind it.' };
