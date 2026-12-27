/* One record per project. Homepage order = order in this list (it is also the phone order).

   place  = [row, first column, width, drop]   columns out of 96, drop in px at a 1440 window
   cover  = one or two pictures: { src, w, h, crop, pos } or a silent loop { video, poster, w, h, crop }
   pair = "I connect the dots between [X] and [Y]."
   type   = what it is, for "Sort by" (can be several)
   where  = the market it was made for
   about  = one or two plain sentences: what is it, why
   did    = what I actually did
   by     = who else, when it matters
   result = what happened after, only when there is something real to say (resultTitle renames the heading)
   client = the small line under the title: the client's name, or what it is when there was no client
   city   = shown after opening, for the two window books
   media  = what you drag through: pictures, { video, poster }, { youtube },
            { stack } = small pictures on top of each other, { flip } = a book turning its own pages.
            size:.7 on any of them shows it smaller than its neighbours
   links   = where to see the real thing
   caseUrl = the older, longer page. Still online, just not linked from here
   small  = opens a little smaller

   For the project's own page, /work/<slug>/, and for search and AI:
   slug     = its address. Never change it once it is online
   own      = I made all of it myself. personal = no client, but not all mine. concept = never launched
   app      = something you can use, not just look at
   org      = the client's proper name, only if `client` above says something longer
   fit      = which needs on /for-ai/ it answers; the list is in tools/site.mjs
   date     = on a YouTube film, the day it was published

   After any change here, run:  node tools/build.mjs
   Anything left out is simply not shown. */
(function(){
  var IMG = 'assets/img/';
  function pic(src, w, h, alt, more){ return Object.assign({ src:IMG + src, w:w, h:h, alt:alt }, more); }
  function book(folder, name){ var a = []; for (var i = 0; i < 21; i++) a.push(pic(folder + '/' + i + '.jpg', 1667, 1250, i ? name + ', spread ' + i : name + ', cover')); return a; }

  function zine(name, alt){ return { flip:[0,1,2,3,4].map(function(i){ return IMG + 'projects/zine-' + name + '-' + i + '.jpg'; }), ms:2000, w:1600, h:900, alt:alt }; }
  function sticker(n, alt){ return pic('vans-' + n + '.gif', 500, 500, alt); }

  window.XY_PROJECTS = [
  { id:'rehearsal', slug:'rehearsal', own:true, app:true, fit:['learning','culture','ai','product'],
    title:'Rehearsal', note:'Winner · Best of AI Studio, Cloud Run Hackathon', year:2025, type:['Interactive'], where:'Everywhere else', place:[1,0,54,0],
    cover:[{ video:'assets/cases/rehearsal-loop.mp4', poster:'assets/cases/rehearsal-poster.jpg', w:1280, h:720, alt:'Dropping the yellow Pegman into a street to start a conversation' }], pair:['Google Maps','the fear of speaking'],
    about:'Drop Pegman anywhere on Google Maps and talk to an AI local, in 37 languages. It started in Cairo, where I said “good morning” in Arabic about 800 times. A safe place to mess up before you do it for real.',
    did:'Idea, design and build, on my own.',
    media:[{ youtube:'BIZWTvgh4OU', date:'2025-11-09', w:1280, h:720, alt:'Rehearsal: the demo' }], links:[['The whole story on Devpost','https://devpost.com/software/rehearsal']] },
  { id:'latrobe-campus', slug:'la-trobe-18707-steps', fit:['campaign','education'],
    title:'18,707 Steps', client:'La Trobe University', year:2025, type:['Campaigns & outdoor'], where:'Australia', place:[1,60,36,50],
    cover:[pic('home/latrobe-campus.jpg',1500,1000,'Roadside billboard: a step counter beside the campus from above')], pair:['a campus','18,707 steps'],
    about:'Australia’s largest metro uni campus. How large is that? Let the steps tell you.',
    did:'Idea, copy and art direction.',
    by:'Final artwork by the La Trobe design production team.',
    resultTitle:'Since then',
    result:'It began as one short project. Many steps later, we’re still working together, on and off.',
    media:[pic('latrobe-billboard.jpg',1600,1067,'The billboard beside a road')], caseUrl:'latrobe-campus.html' },

  { id:'evoto', slug:'evoto-launch-film', fit:['campaign','artcopy','launch','overseas'],
    title:'Your Standard, Our Standard', client:'Evoto', year:2026, type:['Film & TVC'], where:'United States', place:[2,0,52,-36],
    cover:[pic('home/evoto.webp',1141,642,'Film still: Your Standard, Our Standard')], pair:['AI','the photography community'],
    about:'A launch film for photographers, made with photographers. Because saving time shouldn’t mean lowering your standards. Premiered at Evoto’s product launch.',
    did:'Art direction and copywriting, from concept to delivery in two weeks.',
    by:'With Peter Hurley, Mark Wallace and Lindsay Adler.',
    media:[{ youtube:'A3onoKCc_N8', date:'2026-09-22', w:1280, h:720, alt:'Your Standard, Our Standard: the film' }], caseUrl:'evoto.html' },
  { id:'days-before', slug:'days-before-getting-hired', own:true, fit:['culture'],
    title:'Days Before Getting Hired', client:'Website & zines', year:2019, type:['Books & zines','Interactive'], where:'Australia', place:[2,60,36,54],
    cover:[pic('projects/dbgh-home.jpg',1600,1138,'The website: blocks of colour, each with a number'), pic('projects/dbgh-pink.jpg',1400,987,'A pink and blue zine about learning to swim, unfolded')], pair:['my job hunt','yours'],
    about:'I was looking for a job, so I made one for myself. My true story as an international student in Australia, and later in China. I documented the search online, in stories and numbers. The zines were my flyers: handmade, left around the city, and given as a thank-you to everyone who had a coffee with me. One takes a train. The other takes the plunge.',
    did:'Everything: stories, illustration, zines, and my first website, coded from scratch.',
    by:'The website is an archive now, no longer updated.',
    resultTitle:'Since then',
    result:'Another Chinese international student found it useful, and translated it for their own WeChat account.',
    media:[pic('projects/dbgh-home.jpg',1600,1138,'The website: a colour block for every chapter',{ size:.86 }), pic('projects/dbgh-diary.jpg',1600,1138,'The website: a diary entry about an interview that was not like an interview',{ size:.72 }),
      zine('pink','The pink zine, turning its own pages: learning to swim'), pic('projects/dbgh-pink.jpg',1400,987,'The same pink sheet, unfolded',{ size:.72 }),
      zine('yellow','The yellow zine, turning its own pages: squeezing onto a crowded train'), pic('projects/dbgh-yellow-crowd.jpg',1400,987,'The crowd, up close',{ size:.72 })],
    caseUrl:'DBGH.html', links:[['Website archive, 2019','https://daysbeforegettinghired.github.io/daysbeforegettinghired/index.html']] },

  { id:'yifei', slug:'porsche-yifei-ye', fit:['campaign','artcopy','china'],
    title:'Yifei Ye: Dreamers. On.', client:'Porsche', year:2023, type:['Film & TVC'], where:'China', place:[3,38,58,0],
    cover:[pic('projects/yifei.jpg',1500,641,'A racing driver’s eyes through an open helmet')], pair:['a brand’s spirit','a driver’s story'],
    about:'One global campaign. Each market told a story about chasing a dream. In China, ours was about racing driver Yifei Ye, at a race most people there hardly knew. So instead of talking about dreams, I started with plain curiosity. Le Mans is 24 hours long. What do you think about for 24 hours?',
    did:'Developed the concept, wrote the script and led the art direction. Refined the wording with our copywriter. The new concept was approved in one round.',
    media:[{ video:'assets/img/YYF.mp4', poster:'assets/img/projects/yifei.jpg', w:1920, h:1080, alt:'Yifei Ye: Dreamers. On.' }], caseUrl:'YYF.html' },
  { id:'latrobe-students', slug:'la-trobe-picture-your-future', fit:['cultures','education'],
    title:'Picture Your Future', client:'La Trobe University', year:2025, type:['Campaigns & outdoor'], where:'Everywhere else', place:[3,4,20,40],
    cover:[pic('home/latrobe-students.jpg',800,1000,'One student in focus in a blurred crowd')], pair:['international students','their future selves'],
    about:'People study abroad for a better future, so we let them see it. Each student is the main character, already standing in the kind of place they could work one day. Made for international students, mainly in Asia, for paid digital ads.',
    did:'Concept and art direction of the key visuals.',
    by:'This is my creative draft. It was then shot for real, with the final design by the design team.',
    media:[pic('latrobe-kv1.jpg',1080,1350,'Business'), pic('latrobe-kv2.jpg',1080,1350,'Business Analytics'), pic('latrobe-kv3.jpg',1080,1350,'Health'), pic('latrobe-kv4.jpg',1080,1350,'Cybersecurity')], caseUrl:'latrobe-students.html' },

  { id:'her-window', slug:'xiangyi-and-her-window', own:true,
    title:'Xiangyi and Her Window', client:'Book', city:'Melbourne', year:2017, type:['Books & zines'], place:[4,0,20,72], half:true,
    cover:[pic('home/her-window.jpg',1300,975,'Cream book cover with a small photograph of a window')], pair:['a window','Melbourne'],
    about:'Where I lived as a student in Melbourne. A small book about how a place shapes you, and how you learn to live in it.',
    did:'Everything.',
    media:book('placebook','Xiangyi and Her Window'), caseUrl:'PlaceBook.html', links:[['Five years later: Xiangyi and 2501','#2501']] },
  { id:'2501', slug:'xiangyi-and-2501', own:true,
    title:'Xiangyi and 2501', client:'Book', city:'Shanghai', year:2022, type:['Books & zines'], place:[4,25,20,72], half:true,
    cover:[pic('home/2501.jpg',1300,975,'Matching cream book cover with a small photograph of a room')], pair:['a room','Shanghai'],
    about:'My first home in Shanghai, after moving back from Melbourne. Same question, new room.',
    did:'Everything.',
    media:book('2501','Xiangyi and 2501'), caseUrl:'2501.html', links:[['Five years earlier: Xiangyi and Her Window','#her-window']] },
  { id:'vans', slug:'vans-family', org:'Vans', fit:['play','china'],
    title:'Check, Double Check', client:'Vans Family', year:2022, type:['Interactive','Branding & graphics'], where:'China', place:[4,54,42,0],
    cover:[pic('home/vans.jpg',1300,731,'Round stickers, one for each day of the week')], pair:['a classic pattern','a playful game'],
    about:'The Chinese name, 格局翻一番, is one long pun: think bigger, flip the checks, double your luck. So the Vans checkerboard became a memory game, and its characters moved out into gifts and chat stickers.',
    did:'Led the look and designed the UI/UX. Came up with the chat sticker ideas, and directed all the illustrations from sketches to final artwork.',
    by:'All illustrations drawn by the external illustrator.',
    media:[pic('projects/vans-game-1.jpg',2200,911,'The game, from start screen to matching'), pic('projects/vans-game-2.jpg',2200,909,'Four street scenes to collect and share'), pic('projects/vans-form.jpg',1300,1290,'Joining the Vans family: the sign-up form',{ size:.8 }), pic('vans.004.jpeg',1920,1080,'Day-of-the-week stickers',{ size:.8 }),
      { stack:[sticker(9,'Chat sticker: a shoe waving the Vans Family flag'), sticker(1,'Chat sticker: a shoe hugging itself'), sticker(2,'Chat sticker: my mind is a blank checkerboard')] },
      { stack:[sticker(3,'Chat sticker: a shoe lying down, confused'), sticker(5,'Chat sticker: sending love'), sticker(4,'Chat sticker: let’s all go home')] },
      { stack:[sticker(6,'Chat sticker: a shoe covering its mouth'), sticker(8,'Chat sticker: a shoe juggling'), sticker(7,'Chat sticker: a Vans shoebox')] }],
    caseUrl:'vans.html' },

  { id:'hufu', slug:'porsche-hufu', fit:['cultures','play','china'],
    title:'Match the Hu-fu', client:'Porsche', year:2022, type:['Interactive','Branding & graphics'], where:'China', place:[5,0,54,0],
    cover:[pic('home/hufu.jpg',1269,818,'Bronze tiger tally inlaid with gold characters')], pair:['a German sports car','Chinese New Year'],
    about:'A hu-fu is a bronze tiger in two halves. Match them and you command the army. Macan means tiger, and it was the Year of the Tiger, so we made it a game: match the halves, unlock your fortune.',
    did:'Came up with the idea and how the game works, led the art direction, and designed the New Year gift box.',
    result:'2.5 times the interactions of the year before. The client was so happy, they sent us a gift.',
    media:[pic('tiger-0.jpg',1269,818,'The original: a bronze hu-fu'), { video:'assets/cases/macan-loop.mp4', poster:'', loop:true, w:960, h:720, alt:'The game on a phone' }, pic('tiger-1.jpg',1920,1080,'Game screens'), pic('tiger-2.jpg',1920,1080,'Six tiger cards'), pic('tiger-4.jpg',1920,1080,'Tiger illustrations'), pic('tiger-3.jpg',1920,1080,'New Year gift box')], caseUrl:'tiger.html' },
  { id:'happiness', slug:'happiness',
    title:'Happiness', client:'Signal × VicHealth', year:2020, type:['Film & TVC'], where:'Australia', place:[5,64,30,90],
    cover:[{ src:'assets/img/home/happiness.webp', motion:'assets/img/happiness2.gif', w:520, h:293, alt:'The back of a head on turquoise: Remember your own feelings' }], pair:['a real smile','a pretend one'],
    about:'What could a gender equal future look like? A short film made in three days. It got the loudest response at its premiere, and screened at Signal and Bunjil Place Plaza until 2022.',
    did:'Conceived, directed and edited. My first time directing.', by:'With filmmakers Kate Lefoe and Hannah Moore.',
    media:[{ youtube:'itYcwFh0dp0', date:'2020-01-24', w:1280, h:720, alt:'Happiness: the film' }], caseUrl:'Happiness.html' },

  { id:'type-instrument', slug:'type-instrument', own:true, app:true, fit:['culture','play','product'],
    title:'Type Instrument', client:'A letter you can hear', year:2026, type:['Interactive'], where:'Everywhere else', place:[6,6,46,0],
    cover:[{ video:'assets/cases/type-loop.mp4', poster:'assets/cases/type-poster.jpg', w:1188, h:750, alt:'A letter being typed, every key turning into a chord below it' }], pair:['typing','composing'],
    about:'I wanted to give my friends songs, so I made typing feel like playing the piano. Every keystroke becomes a chord. Every pause leaves a little space. Even the words you delete leave a trace. Your friend hears the song first, and sees the message at the end.',
    did:'Idea, design and build.',
    media:[{ video:'assets/cases/type-loop.mp4', poster:'assets/cases/type-poster.jpg', loop:true, w:1188, h:750, alt:'A letter being typed, every key turning into a chord below it' }], links:[['Write a letter','type_instrument.html'], ['How it started, on Instagram','https://www.instagram.com/reel/Ddx1hzvNVYv/']] },
  { id:'air-swimming', slug:'air-swimming', own:true, app:true, fit:['culture','play'],
    title:'Air Swimming', client:'Put your head in the water', year:2026, type:['Interactive'], where:'Everywhere else', place:[6,62,34,96],
    cover:[{ video:'assets/cases/swim-loop.mp4', poster:'assets/cases/swim-poster.jpg', w:1280, h:720, alt:'xyxy as a figure made of dots, swimming in a sea of dots as small birds fly by' }], pair:['swimming','staying dry'],
    about:'I was learning how to relax. On the ferry to Geelong, I met some people who told me the secret: put your head in the water. It’s different, it’s totally different. But I couldn’t swim. So I made a sea on land. You don’t have to look good in it. Just swim, swim, swim, any way you like.',
    did:'Idea, design and build.', resultTitle:'Since then', result:'I learned to swim this year. For real, in water.',
    by:'Inspired by BTS’s “SWIM” video too. It asks for your camera, and the picture stays on your own device.',
    media:[{ video:'assets/cases/swim-dive.mp4', poster:'assets/cases/swim-dive.jpg', loop:true, w:1280, h:720, alt:'An empty sea made of dots. xyxy wades in, swims, puts her head under and is gone' }], links:[['Go for a swim','swim.html'], ['Watch me swim, on Instagram','https://www.instagram.com/reel/DWTSQ_rjUCm/']] },

  { id:'infinix', slug:'infinix-hot-60', fit:['launch','cultures','overseas'],
    title:'HOT 60 Series', client:'Infinix', year:2025, type:['Film & TVC'], where:'Everywhere else', place:[7,5,22,120],
    cover:[{ video:'assets/img/slim3.mp4', poster:'assets/img/home/infinix.webp', w:720, h:1280, crop:'1/1', alt:'A phone slides out of a house of cards, and nothing falls' }], pair:['a phone','the meaning of thin'],
    about:'One phone, many countries, many languages. So we used none. A bookmark, a paper balloon, a house of cards: you see how thin it is, wherever you are.',
    did:'Art direction. Made as a social module any market could pick up and post, especially the ones without a production team of their own.',
    by:'Produced by an external studio.',
    media:[{ video:'assets/img/slim3.mp4', loop:true, w:720, h:1280, alt:'House of cards' }, { video:'assets/img/slim1.mp4', loop:true, w:720, h:1280, alt:'Bookmark' }, { video:'assets/img/slim2.mp4', loop:true, w:720, h:1280, alt:'Paper balloons' }], caseUrl:'slim.html' },
  { id:'summer', slug:'porsche-life-is-short', fit:['artcopy'],
    title:'Life Is Short, Days Are Long', client:'Porsche', year:2022, type:['Campaigns & outdoor','Film & TVC'], where:'China', place:[7,38,58,0],
    cover:[pic('projects/summer-red.jpg',1500,1000,'A glowing billboard on a dark building, the sunset behind the car stretched into lines')], pair:['a summer day','a longer moment'],
    about:'How do you make summer more summer? Stretch it. Moments pulled into long lines, until a short season feels long. On billboards, and in film.',
    did:'Art direction and copywriting, including my first line in English.',
    media:[pic('projects/summer-red.jpg',1500,1000,'Billboard: sunset'), pic('projects/summer-green.jpg',1500,1000,'Billboard: forest'), pic('projects/summer-blue.jpg',1500,1000,'Billboard: sea'), pic('projects/summer-line.jpg',1600,808,'Life is short. Days are long.'), pic('projects/summer-car.jpg',1600,891,'Key visual'), { video:'assets/img/summer-1.mp4', w:1920, h:1080, alt:'The film' }], caseUrl:'summer.html' },

  { id:'liene', slug:'liene-nyu', fit:['education'],
    title:'Stick, Explore, Welcome to NYU', client:'Liene', year:2026, type:['Campaigns & outdoor','Branding & graphics'], where:'United States', place:[8,0,24,60],
    cover:[pic('liene-kv.jpg',1800,1000,'Cut-paper lettering beside a campus map covered in stickers')], pair:['a sticker printer','a first day at NYU'],
    about:'A real booth on campus, built around a free NYU map and a sticker kit. Students made theirs on the spot, the printer showed off live, and everybody got lost a little less.',
    did:'Led creative direction and delivered every key visual, from the booth’s signage to maps, stickers and social.',
    result:'62.6K Instagram impressions from four posts, 2.5 times the estimate.',
    media:[pic('liene-kv.jpg',1800,1000,'Key visual'), pic('projects/liene-booth.jpg',1800,1350,'The booth at NYU Welcome: the campaign wall, maps and stickered merch, with two people talking in front'), pic('liene-story.jpg',1080,1920,'Social story with photographs from the day'), pic('liene-poster.jpg',1024,1280,'Poster')],
    links:[['See the booth on Instagram','https://www.instagram.com/reel/Dc-xztLNFNB/']], caseUrl:'liene.html' },
  { id:'outdoors', slug:'outdoors-a-to-z', own:true, fit:['culture'],
    small:true, title:'Outdoors A to Z', client:'Travel zine', year:2018, type:['Books & zines'], where:'Australia', place:[8,34,30,0],
    cover:[pic('outdoors/intro.webp',1482,2048,'A small yellow zine hanging from a clip',{ crop:'3/4', pos:'50% 72%' }), pic('outdoors/intro-detail.webp',2000,2048,'Its first page up close, handwritten: From 9/3/2018 to 12/3/2018, I took an intro trip',{ crop:'3/4', pos:'48% 50%' })], pair:['the alphabet','four days outdoors'],
    about:'Four days outdoors, by someone who isn’t sporty.',
    by:'Sold at the Melbourne Art Book Fair.',
    media:[{ flip:Array.from({ length:17 }, function(_, i){ return IMG + 'outdoors/page-' + i + '.jpg'; }), w:840, h:1400, alt:'The whole zine, turning its own pages' }, pic('outdoors/intro-detail.webp',2000,2048,'The introduction up close: a trip from 9 to 12 March 2018'), pic('outdoors/volleyball-gear.webp',1482,2048,'A volleyball net between two trees, and a camper loaded with labelled gear',{ crop:'3/5' }), pic('outdoors/croissant.webp',2000,2048,'C: The breakfast for the first morning is croissants!'), pic('outdoors/wasps-group.webp',1482,2048,'Wasps, and a group photograph',{ crop:'3/5' })] },
  { id:'flyline', slug:'porsche-fly-line-bangs', concept:true,
    title:'Fly-line Bangs', client:'Porsche, concept', year:2024, type:['Campaigns & outdoor'], where:'China', place:[8,70,26,90],
    cover:[pic('home/flyline.jpg',960,540,'A sharply cut fringe with the words Fly-line Bangs')], pair:['Porsche','fashion'],
    about:'In many markets, Porsche is a classic you inherit. In China, it’s a fashion icon first. So we took the famous line of the 911, from roof to tail, and turned it into a haircut, with Shanghai Fashion Week in mind.',
    did:'Started the idea. Led concept, visual story and copy.',
    media:[pic('enhance.007.jpeg',960,540,'Title slide: Fly-line Bangs'), pic('enhance.005.jpeg',960,540,'How hairstyles have marked social change'), pic('enhance.010.jpeg',960,540,'Phase 1: celebrity endorsement'), pic('enhance.011.jpeg',960,540,'Phase 1: fashion brand collaboration'), pic('enhance.012.jpeg',960,540,'Phase 2: the Fly-line Bangs salon'), pic('enhance.013.jpeg',960,540,'Phase 2: the photo booth'), pic('enhance.014.jpeg',960,540,'Phase 2: the social media wall')],
    caseUrl:'Fly-lineBangs.html' },

  { id:'google-earth', slug:'google-earth-book', personal:true, fit:['culture'],
    title:'My Journey to the Centre of Google Earth', client:'Book', year:2018, type:['Books & zines'], where:'Australia', place:[9,10,24,30],
    cover:[pic('home/google-earth.jpg',912,684,'White paperback standing upright')], pair:['an essay','the way you read it'],
    about:'An essay by Simon Sellars, printed the way I actually read it: falling asleep, checking my phone, waiting for messages. Sold at the 2018 Melbourne Art Book Fair.',
    did:'Everything but the essay.', by:'Made in Stuart Geddes’ studio at RMIT. Essay republished with permission.',
    media:[pic('project-10-0.jpg',912,684,'The cover'), pic('project-10-1.gif',2039,1650,'Falling asleep while reading'), pic('project-10-2.gif',2039,1650,'Waiting for messages')], caseUrl:'PostDigitalBook.html' },
  { id:'porsche-911', slug:'porsche-911-60th',
    title:'Nobody Needs It, Everybody Wants It', client:'Porsche', year:2023, type:['Film & TVC'], where:'China', place:[9,58,34,0],
    cover:[pic('projects/porsche-911.jpg',1500,937,'An orange Porsche 911 in front of a vintage bus')], pair:['a 60th birthday','a new audience'],
    about:'The 911 turned 60, but in China a 60th birthday doesn’t sell a car. So we went back to a line from the brand’s own DNA and told the story in reverse: all the reasons nobody needs a 911, which is why everybody wants one.',
    did:'Came up with the reverse storytelling, and led the art direction.',
    by:'Copy refined by the team’s copywriter.',
    media:[{ video:'assets/img/Master_911_60th_0925.m4v', poster:'assets/img/projects/porsche-911.jpg', w:1920, h:1080, alt:'The 911 anniversary film' }], caseUrl:'Porsche911.html' }
  ];

  // Opening a project changes the address to /work/<slug>/, so every path has to be a full one
  var tag = typeof document !== 'undefined' && document.currentScript, root = tag && /^http/.test(tag.src) ? new URL('../../', tag.src).href : '';
  function full(o){ ['src', 'video', 'poster', 'motion'].forEach(function(k){ if (o[k]) o[k] = root + o[k]; }); if (o.flip) o.flip = o.flip.map(function(f){ return root + f; }); (o.stack || []).forEach(full); }
  window.XY_PROJECTS.forEach(function(p){ if (root) p.cover.concat(p.media).forEach(full); if (root) (p.links || []).forEach(function(l){ if (!/^(https?:|#)/.test(l[1])) l[1] = root + l[1]; }); p.url = root ? root + 'work/' + p.slug + '/' + (window.XY_INDEX || '') : '#' + p.id; });
})();
