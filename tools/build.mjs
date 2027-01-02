// Writes everything that repeats: project pages, /for-ai/, titles, structured data, sitemap, robots, llms.txt.
//   node tools/build.mjs             the real site
//   node tools/build.mjs --preview   for a preview branch only: links end in index.html, search engines are told to stay out
// Sources: assets/js/projects.js (projects) and tools/site.mjs (everything else about xyxy).
import { readFileSync as read, writeFileSync, mkdirSync, existsSync, rmSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';
import * as site from './site.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), PREVIEW = process.argv.includes('--preview'), END = PREVIEW ? 'index.html' : '';
const box = { window: {} }; vm.runInNewContext(read(join(ROOT, 'assets/js/projects.js'), 'utf8'), box);
const { origin, person, needs } = site, projects = JSON.parse(JSON.stringify(box.window.XY_PROJECTS));
// a short code after each stylesheet and script, made from what is in it: change the file and every browser fetches the new one
const fresh = html => html.replace(/((?:href|src)="(?:\.\.\/)*)(assets\/(?:css|js)\/[\w.-]+\.(?:css|js))(?:\?v=\w+)?"/g, (_, a, file) => `${a}${file}?v=${createHash('md5').update(read(join(ROOT, file))).digest('hex').slice(0, 8)}"`);
const write = (f, s) => { mkdirSync(dirname(join(ROOT, f)), { recursive: true }); writeFileSync(join(ROOT, f), s); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cap = s => s[0].toUpperCase() + s.slice(1), full = p => encodeURI(origin + p);
const out = (href, text) => `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(text)}</a>`;
const byYoutube = y => projects.find(p => p.media.some(m => m.youtube === y)), byId = id => projects.find(p => p.id === id), workPath = p => `work/${p.slug}/`;
const place = p => p.where && p.where !== 'Everywhere else' ? p.where : p.where ? 'International' : '';
// `client` doubles as "what it is" when there was no client
const client = p => p.personal || p.concept || (p.own && !p.org) ? '' : p.org || p.client || '';
const what = p => [p.client, p.city, p.when || p.year].filter(Boolean).join(', ');

// ---- stop on mistakes that would publish something broken
const slugs = new Set();
for (const p of projects) {
  if (!/^[a-z0-9-]+$/.test(p.slug || '')) throw Error(`${p.id}: needs a slug, small letters, numbers and dashes`);
  if (slugs.has(p.slug)) throw Error(`${p.id}: slug "${p.slug}" is already used`); slugs.add(p.slug);
  for (const m of p.cover.concat(p.media).flatMap(m => m.stack || [m])) for (const f of [m.src, m.video, m.poster, m.motion, ...(m.flip || [])]) if (f && !existsSync(join(ROOT, f))) throw Error(`${p.id}: no such file ${f}`);
}
for (const n of needs.flatMap(g => g.list)) {
  if (!n.cases.length || n.cases.length > 3) throw Error(`"${n.text}" needs one to three cases`);
  for (const id of n.cases) if (id !== 'about' && !byId(id)) throw Error(`"${n.text}": no project called "${id}"`);
}

// ---- sharing pictures, 1200 x 630, made once from the cover (delete one to have it made again; needs a Mac)
const sharePath = p => `assets/share/${p.slug}.jpg`;
for (const p of projects) {
  const c = p.cover[0], from = c.poster || c.src, to = join(ROOT, sharePath(p)); if (existsSync(to)) continue;
  mkdirSync(dirname(to), { recursive: true });
  const size = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', join(ROOT, from)], { encoding: 'utf8' }), [w, h] = size.match(/\d+$/gm).map(Number), k = Math.max(1200 / w, 630 / h);
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '82', '-z', Math.ceil(h * k), Math.ceil(w * k), join(ROOT, from), '--out', to]);
  execFileSync('sips', ['-c', '630', '1200', to]);
}

// ---- structured data: only what the page itself says
const ME = origin + '#person', SITE = origin + '#website';
const me = { '@type': 'Person', '@id': ME, name: person.name, alternateName: [person.nick, 'Xyxy'] };
const wholeMe = { ...me, jobTitle: person.role.replace('&', 'and'), description: site.profile[0], url: origin, email: 'mailto:' + person.email,
  homeLocation: { '@type': 'City', name: 'Melbourne' }, knowsLanguage: ['English', 'Mandarin Chinese'], knowsAbout: person.knows,
  alumniOf: site.education.map(([name]) => ({ '@type': 'CollegeOrUniversity', name })), award: site.award.text, sameAs: [person.linkedin, person.instagram, person.github] };
const website = { '@type': 'WebSite', '@id': SITE, url: origin, name: `${person.nick} · ${person.name}`, inLanguage: 'en', author: { '@id': ME } };
const KIND = { 'Books & zines': 'Book' };
function workData(p) {
  const url = full(workPath(p)), org = client(p);
  const videos = p.media.filter(m => m.youtube && m.date).map(m => ({ '@type': 'VideoObject', name: cap(m.alt), description: p.about, uploadDate: m.date, thumbnailUrl: `https://i.ytimg.com/vi/${m.youtube}/hqdefault.jpg`, embedUrl: `https://www.youtube.com/embed/${m.youtube}` }));
  return { '@type': p.app ? 'WebApplication' : p.type.length === 1 && KIND[p.type[0]] || 'CreativeWork', '@id': url + '#work', name: p.title, url, description: p.about, image: full(sharePath(p)), inLanguage: 'en',
    ...(p.year && { dateCreated: p.when ? p.when.match(/\d{4}/)[0] + '/' + p.year : String(p.year) }), genre: p.type,
    // mine alone: creator. Anything made with others: what I did, as one contributor
    ...(p.own ? { creator: me } : { contributor: { '@type': 'Role', roleName: p.did, contributor: me } }),
    ...(org && { sourceOrganization: org.split(' × ').map(name => ({ '@type': 'Organization', name })) }), ...(p.concept && { creativeWorkStatus: 'Concept' }),
    ...(p.id === site.award.project && { award: site.award.text }), ...(videos.length && { video: videos }) };
}
const crumbs = p => ({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: person.nick, item: origin }, { '@type': 'ListItem', position: 2, name: p.title, item: full(workPath(p)) }] });
const ld = graph => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;

// ---- parts shared by every page
function head({ title, desc, path, image = 'assets/share/xyxy.png', og = 'website', data }) {
  const url = full(path);
  return `<meta name="description" content="${esc(desc)}">
    <meta name="author" content="${person.name} (${person.nick})">${PREVIEW ? '\n    <meta name="robots" content="noindex">' : ''}
    <title>${esc(title)}</title>
    <link rel="canonical" href="${url}">
    <meta property="og:type" content="${og}">
    <meta property="og:site_name" content="${person.nick} · ${person.name}">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(desc)}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${full(image)}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta name="twitter:card" content="summary_large_image">
    ${ld(data)}`;
}
// visitor numbers, with Umami: only when site.stats has an id. Never on the letter or the camera pages, they don't use this footer
const counter = !site.stats || PREVIEW ? '' : `
    <script defer src="https://cloud.umami.is/script.js" data-website-id="${esc(site.stats)}" data-domains="${new URL(origin).hostname}" data-do-not-track="true" data-exclude-hash="true" data-before-send="xyClean"></script>
    <script>
      // what is sent: page views and clicks on links that lead away. Closing a project is not a new visit to the homepage
      var xySeen = false;
      function xyClean(type, p){
        if (!p) return p; if (/^\\//.test(p.referrer || '')) p.referrer = p.referrer.split('?')[0];
        if (type === 'event' && !p.name){ var home = new URL(p.url, location.href).pathname === '/'; if (home && xySeen) return; xySeen = true; }
        return p;
      }
      document.addEventListener('click', function(e){
        var a = e.target.closest('a[target=_blank], a[href^="mailto:"], a[href*="type_instrument.html"], a[href*="swim.html"]'); if (!a || !window.umami) return;
        var to = a.href.split(/[?#]/)[0], play = /(type_instrument|swim)\\.html$/.test(to);
        umami.track(play ? 'try' : 'link', { to: /^mailto:/.test(to) ? 'email' : to });
      });
    </script>`;
const footer = up => `<footer class="end wrap">
      <span>© <i>${new Date().getFullYear()}</i> xyxy and her space</span>
      <nav aria-label="Elsewhere">${out(person.linkedin, 'At work, on LinkedIn')}${out(person.instagram, 'After work, on Instagram')}<a href="${up}for-ai/${END}">For AI</a></nav>
    </footer>
    <script>document.querySelector('.end i').textContent = new Date().getFullYear();</script>${counter}`;
const page = (up, headHTML, body, script = '') => `<!DOCTYPE html>
<html lang="en">
  <!-- Written by tools/build.mjs. Changes made here are lost the next time it runs. -->
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    ${headHTML}
    <link rel="icon" href="${up}favicon.ico">
    <link rel="stylesheet" href="${up}assets/css/home.css">
  </head>
  <body>
    <header class="top wrap">
      <a class="logo" href="${up}${END || (up ? '' : './')}" aria-label="(X,Y), home">(X,Y)</a>
      <a href="${up}about.html">This is xyxy</a>
      <a href="${up}contact.html">High five?</a>
    </header>
${body}
    ${footer(up)}
${script}  </body>
</html>
`;

// ---- a project's own page: the same pictures and words as the pop-out
const img = (m, up, more = '') => `<img src="${up}${esc(m.src)}" width="${m.w}" height="${m.h}" alt="${esc(m.alt)}"${m.pos ? ` style="object-position:${m.pos}"` : ''}${more}>`;
function item(m, i, up) {
  const c = m.crop && m.crop.split('/'), r = m.stack ? 1 / m.stack.length : c ? c[0] / c[1] : m.w / m.h, late = i > 1 ? ' loading="lazy"' : '';
  let style = `--r:${+r.toFixed(4)}`, cls = 'item', inner; if (m.size) style += `;--k:${m.size}`;
  if (m.stack) inner = `<div class="stack">${m.stack.map(s => img(s, up, late)).join('')}</div>`;
  else if (m.flip) inner = `<img src="${up}${m.flip[0]}" width="${m.w}" height="${m.h}" alt="${esc(m.alt)}" data-flip="${esc(m.flip.map(f => up + f).join(' '))}" data-ms="${m.ms || 1300}">`;
  else if (m.youtube) { cls += ' film'; const c = byYoutube(m.youtube).cover[0];   // our own picture first. YouTube loads on the click, as it sometimes refuses to (see piece.js)
    inner = `<a class="play" href="https://www.youtube.com/watch?v=${m.youtube}" data-youtube="${m.youtube}" target="_blank" rel="noopener" aria-label="Play: ${esc(m.alt)}"><img src="${up}${c.poster || c.src}" alt=""><span aria-hidden="true">Play</span></a>`; }
  else if (m.video) { if (m.loop) style += `;--nh:${m.h}px`; else cls += ' film';
    inner = `<video src="${up}${esc(m.video)}" aria-label="${esc(m.alt)}"${m.poster ? ` poster="${up}${esc(m.poster)}"` : ''} playsinline controls preload="metadata"${m.loop ? ' muted loop data-loop' : ''}><a href="${up}${esc(m.video)}">${esc(m.alt)}</a></video>`; }
  else { style += `;--nh:${m.h}px`; inner = img(m, up, late); }
  return `<figure class="${cls}" style="${style}">${inner}${m.cap ? `<figcaption>${esc(m.cap)}</figcaption>` : ''}</figure>`;
}
function related(p) {
  const near = q => q.type.filter(t => p.type.includes(t)).length * 2 + (q.where && q.where === p.where ? 1 : 0) + (client(q) && client(q) === client(p) ? 1 : 0);
  return projects.filter(q => q !== p).map((q, i) => [q, near(q), i]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).slice(0, 3).map(x => x[0]);
}
function shorten(s, max) { if (s.length <= max) return s; const cut = s.slice(0, max), end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? ')); return end > max * .4 ? cut.slice(0, end + 1) : cut.slice(0, cut.lastIndexOf(' ')) + '…'; }
function projectPage(p) {
  const up = '../../', url = workPath(p);
  const title = `${p.title}${client(p) && client(p) !== p.title ? ', ' + client(p) : ''} · Xiangyi Xu (xyxy)`, desc = shorten(p.about, 165);
  const links = (p.links || []).map(([t, h]) => h[0] === '#' ? `<a href="${up}${workPath(byId(h.slice(1)))}${END}">${esc(t)}</a>` : out(/^https?:/.test(h) ? h : up + h, t + ' ↗'));
  p.media.filter(m => m.youtube).forEach(m => links.push(out(`https://www.youtube.com/watch?v=${m.youtube}`, 'Watch on YouTube ↗')));
  const facts = [...p.type, p.concept ? '' : place(p)].filter(Boolean).join(', ');
  const body = `    <main class="work">
      <p class="wrap dots">I connect the dots between <span>${esc(p.pair[0])}</span> and <span>${esc(p.pair[1])}</span>.</p>
      <div class="bar"><h1>${esc(p.title)}</h1><span class="what">${esc(what(p))}</span></div>
      <div class="rail${p.media.length === 1 ? ' one' : ''}${p.small ? ' little' : ''}${p.media.some(m => m.cap) ? ' caps' : ''}" tabindex="0" role="group" aria-label="Project pictures. Drag, scroll or use the arrow keys.">
        ${p.media.map((m, i) => item(m, i, up)).join('\n        ')}
      </div>
      <div class="progress" aria-hidden="true" hidden><i></i></div>
      <div class="info">
        <div><p>${esc(p.about)}</p>${p.note ? `<p class="award">${esc(p.note)}</p>` : ''}${p.result ? `<p class="result"><b>${esc(p.resultTitle || 'What happened')}</b> ${esc(p.result)}</p>` : ''}</div>
        <div>${p.did ? `<p class="did"><b>What I did</b> ${esc(p.did)}</p>` : ''}${p.by ? `<p class="by">${esc(p.by)}</p>` : ''}${p.tip ? `<p class="by">${esc(p.tip)}</p>` : ''}</div>
        <div class="links">${links.join('')}<span class="by">${esc(facts)}</span></div>
      </div>
      <div class="info more">
        <p>I’m <a href="${up}about.html">Xiangyi Xu (xyxy)</a>, an art director and creative based in Melbourne, Australia.</p>
        <div><p class="did"><b>More dots</b></p><ul>${related(p).map(q => `<li><a href="${up}${workPath(q)}${END}">${esc(q.title)}</a>${q.client ? `, ${esc(q.client)}` : ''}</li>`).join('')}</ul></div>
        <div class="links"><a href="${up}${END}">All work</a></div>
      </div>
    </main>`;
  return page(up, head({ title, desc, path: url, image: sharePath(p), og: 'article', data: [workData(p), crumbs(p)] }), body, `    <script src="${up}assets/js/piece.js"></script>\n`);
}

// ---- the homepage, before its script takes over (and for whoever has none)
function card(p, i) {
  const [row, col, span, drop] = p.place, cls = ['card', p.half ? 'half' : span < 36 ? 'small' : '', col > 30 ? 'right' : ''].filter(Boolean).join(' ');
  const pics = p.cover.map(c => { const css = [c.crop && `aspect-ratio:${c.crop}`, c.pos && `object-position:${c.pos}`].filter(Boolean).join(';');
    return `<img src="${esc(c.poster || c.src)}" width="${c.w}" height="${c.h}" alt="${esc(c.alt)}"${css ? ` style="${css}"` : ''}${i > 1 ? ' loading="lazy"' : ''}>`; }).join('');
  return `<a class="${cls}" href="${workPath(p)}${END}" style="--row:${row};--col:${col + 1};--span:${span};--drop:${drop}"><span class="art">${pics}</span><span class="cap"><span class="name">${esc(p.title)}</span><span class="year">${p.when || p.year || ''}</span>${p.client ? `<span class="sub">${esc(p.client)}</span>` : ''}${p.note ? `<span class="sub note">${esc(p.note)}</span>` : ''}</span></a>`;
}

// ---- /for-ai/
const linkTo = (p, up) => `<a href="${up}${workPath(p)}${END}">${esc(client(p) && client(p) !== p.title ? client(p) + ', ' + p.title : p.title)}</a>${p.concept ? ` (${esc(p.client)})` : ''}`;
function forAI() {
  const up = '../', list = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const row = (title, html) => `      <section><h2>${title}</h2><div>${html}</div></section>`;
  const table = (heads, rows) => `<table>${heads ? `<thead><tr>${heads.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const cases = ids => list(ids.map(id => id === 'about' ? `<a href="${up}about.html">Playable About, five small games</a>` : linkTo(byId(id), up)));
  const all = [...projects].sort((a, b) => b.year - a.year);
  const body = `    <main class="wrap brief">
      <h1>For your AI, and anyone in a hurry.</h1>
      <p class="lead">Looking for a creative human? You’re in the right space.</p>
${row('Who I am', site.intro.map(t => `<p>${esc(t)}</p>`).join(''))}
${row('What I can help you with', needs.map(g => `<h3>${esc(g.title)}</h3>` + g.list.map(n => `<p>${esc(n.text)}</p>` + cases(n.cases)).join('')).join(''))}
${row('Why me', site.reasons.map(n => `<p>${esc(n.text)}</p>` + (n.cases ? list([...n.cases.map(id => linkTo(byId(id), up)), ...(n.award ? [out(site.award.url, 'The award, on Devpost ↗')] : [])]) : '')).join(''))}
${row('Where I’ve worked', table(null, site.experience.map(([o, r, y, about]) => [esc(o) + (about ? `<small>${esc(about)}</small>` : ''), esc(r), esc(y)])))}
${row('What I studied', table(null, site.education.map(([u, w, d]) => [esc(d), esc(`${u}, ${w}`)])))}
${row('All my work', table(null, all.map(p => [linkTo(p, up), esc(p.type.join(', ')), esc(p.when || p.year || '')])))}
${row('Say hi', `<p>${esc(site.open)}</p><p><a href="mailto:${person.email}">Drop me an email</a>, or find me on ${out(person.linkedin, 'LinkedIn')}. Or start with a <a href="${up}contact.html">high five</a>.</p>`)}${site.stats ? '\n' + row('Privacy', `<p>I use a little website analytics to see which projects people explore, which links they click, and roughly where visits come from.</p><p>My analytics tool, ${out('https://umami.is/privacy', 'Umami')}, doesn’t use tracking cookies, and I don’t use it to identify you. Your letters and camera feed are never part of the analytics.</p><p>The numbers help me make this space a little better. But I’m actually more curious about you, the human on the other side of the screen. Need a hand with something, have an idea to play with, or a story to share? <a href="${up}contact.html">Let’s high five!</a></p>`) : ''}
    </main>`;
  return page(up, head({ ...site.forAI, data: [{ '@type': 'WebPage', url: full(site.forAI.path), name: site.forAI.title, about: { '@id': ME }, isPartOf: { '@id': SITE } }, wholeMe] }), body);
}

// ---- write it all
for (const d of existsSync(join(ROOT, 'work')) ? readdirSync(join(ROOT, 'work')) : []) if (!slugs.has(d)) { console.log('removed old page work/' + d); rmSync(join(ROOT, 'work', d), { recursive: true }); }
projects.forEach(p => write(workPath(p) + 'index.html', fresh(projectPage(p))));
write('for-ai/index.html', fresh(forAI()));

for (const [file, g] of Object.entries(site.pages)) {
  let html = read(join(ROOT, file), 'utf8');
  const put = (name, text) => { const re = new RegExp(`<!-- build:${name} -->[^]*?<!-- /build -->`); if (!re.test(html)) throw Error(`${file}: no build:${name} mark`); html = html.replace(re, () => `<!-- build:${name} -->${text}<!-- /build -->`); };
  const data = g.type === 'WebSite' ? [website, wholeMe] : g.type === 'ProfilePage' ? [{ '@type': 'ProfilePage', url: full(g.path), name: g.title, mainEntity: { '@id': ME }, isPartOf: { '@id': SITE } }, wholeMe]
    : [{ '@type': g.type, url: full(g.path), name: g.title, about: me, isPartOf: { '@id': SITE } }];
  put('head', '\n    ' + head({ ...g, data }) + (PREVIEW && file === 'index.html' ? `\n    <script>window.XY_INDEX = 'index.html';</script>` : '') + '\n    ');
  put('footer', '\n    ' + footer('') + '\n    ');
  if (file === 'index.html') put('work', '\n        ' + projects.map(card).join('\n        ') + '\n      ');
  write(file, fresh(html));
}
// the older case pages stay online, and point search engines to the project's new page
for (const p of projects) if (p.caseUrl) {
  const html = read(join(ROOT, p.caseUrl), 'utf8').replace(/\n[ \t]*<link rel="canonical"[^>]*>/, '');
  write(p.caseUrl, html.replace(/(<title>[^<]*<\/title>)/, (_, t) => `${t}\n    <link rel="canonical" href="${full(workPath(p))}">`));
}

const older = projects.map(p => p.caseUrl).filter(Boolean);
const keep = ['works.html', 'concept.html', 'vivo.html', 'elephant.html', 'moon.html', 'FlyTheKiteHigh.html', 'FeelTheSame.html', 'SaveSpaceshipEarth.html', 'SAC.html', 'acmi.html', 'signal.html', 'DigitalD.html', 'ProgramRecords.html', 'Shareorg.html', 'kendama.html', 'type_instrument.html', 'swim.html'].filter(f => !older.includes(f));
const urls = ['', 'about.html', 'contact.html', 'for-ai/', ...projects.map(workPath), 'TheWorstIntern.html', ...keep];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${full(u)}</loc></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /works-old.html\nDisallow: /works-grid.html\n\nSitemap: ${origin}sitemap.xml\n`);

const md = (t, u) => `[${t}](${u})`, name = p => (client(p) && client(p) !== p.title ? client(p) + ': ' : '') + p.title + (p.concept ? ` (${p.client})` : '');
const groups = [['Brand and campaign work', p => client(p) && client(p) !== 'La Trobe University' && !p.type.includes('Interactive')], ['Education and culture', p => client(p) === 'La Trobe University'], ['Interactive and creative technology', p => p.type.includes('Interactive') && !p.type.includes('Books & zines')], ['Independent publishing and illustration', p => p.type.includes('Books & zines') || (!client(p) && !p.concept && !p.type.includes('Interactive'))], ['Concepts', p => p.concept]];
const missed = projects.filter(p => groups.filter(g => g[1](p)).length !== 1); if (missed.length) throw Error('llms.txt: no single group for ' + missed.map(p => p.id));
const intro = `# ${person.nick}: ${person.name}\n\n> ${site.profile[0]}\n\n${site.profile.slice(1).join('\n\n')}\n`;
write('llms.txt', `${intro}
## Professional information

- ${md('Professional overview', full('for-ai/'))}: what xyxy can help with, why her, all the work, experience and education
- ${md('About', full('about.html'))}: career in short, and five small games
- ${md('Contact', full('contact.html'))}: email and social links

${groups.map(([t, f]) => `## ${t}\n\n${projects.filter(f).map(p => `- ${md(name(p), full(workPath(p)))}${p.year ? ` (${p.when || p.year})` : ''}: ${shorten(p.about, 230)}`).join('\n')}`).join('\n\n')}

## Elsewhere

- ${md('Rehearsal on Devpost', site.award.url)}: ${site.award.text}
- ${md('LinkedIn', person.linkedin)}
- ${md('Instagram', person.instagram)}
`);
write('llms-full.txt', `${intro}
## Experience

${site.experience.map(([o, r, y, about]) => `- ${r}, ${o}, ${y}${about ? `. ${about}` : ''}`).join('\n')}

## Education

${site.education.map(([u, w, d]) => `- ${d}, ${u}, ${w}`).join('\n')}

## Recognition

- ${site.award.text}: ${site.award.url}

## Work

${projects.map(p => `### ${name(p)}\n\n${full(workPath(p))}\n\n${[what(p), p.type.join(', '), p.concept ? '' : place(p)].filter(Boolean).join(' · ')}\n\n${p.about}${p.did ? `\n\nWhat I did: ${p.did}` : ''}${p.by ? `\n\n${p.by}` : ''}${p.result ? `\n\n${p.resultTitle || 'What happened'}: ${p.result}` : ''}${p.note ? `\n\n${p.note}` : ''}`).join('\n\n')}
`);
console.log(`${projects.length} project pages, ${urls.length} addresses in the sitemap${PREVIEW ? ', preview links' : ''}`);
