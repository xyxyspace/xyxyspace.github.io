/* One record per project. Homepage order = order in this list (it is also the phone order).

   place  = [row, first column, width, drop]   columns out of 96, drop in px at a 1440 window
   cover  = one or two pictures: { src, w, h, crop, pos } or a silent loop { video, poster, w, h, crop }
   pair = "I connect the dots between [X] and [Y]."
   when   = the year as words, when one number is not true (year is still used for sorting)
   type   = what it is, for "Sort by" (can be several)
   where  = the market it was made for
   about  = one or two plain sentences: what is it, why
   did    = what I actually did
   by     = who else, or what it was built with, when it matters
   tip    = something to know before trying it
   result = what happened after, only when there is something real to say (resultTitle renames the heading)
   client = the small line under the title: the client's name, or what it is when there was no client
   city   = shown after opening, for the two window books
   media  = what you drag through: pictures, { video, poster }, { youtube },
            { stack } = small pictures on top of each other, { flip } = a book turning its own pages.
            size:.7 on any of them shows it smaller than its neighbours
            cap:'...' on any of them puts a small line of text under it
   links   = where to see the real thing
   caseUrl = the older, longer page. Still online, just not linked from here
   small  = opens a little smaller

   For the project's own page, /work/<slug>/, and for search and AI:
   slug     = its address. Never change it once it is online
   own      = I made all of it myself (with `org` too: alone, for a client). personal = no client, but not all mine. concept = never launched
   app      = something you can use, not just look at
   org      = the client's proper name, only if `client` above says something longer
   (Which projects answer which need on /for-ai/ is chosen by hand in tools/site.mjs)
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
  { id:'rehearsal', slug:'rehearsal', own:true, app:true,
    title:'Rehearsal', note:'Winner · Best of AI Studio, Cloud Run Hackathon', year:2025, type:['Interactive'], where:'Everywhere else', place:[1,0,54,0],
    cover:[{ video:'assets/cases/rehearsal-loop.mp4', poster:'assets/cases/rehearsal-poster.jpg', w:1280, h:720, alt:'Dropping the yellow Pegman into a street to start a conversation' }], pair:['Google Maps','the fear of speaking'],
    about:'Pick anywhere on Google Maps and practise a real conversation with an AI local before you go, in 37 languages. It started in Cairo, where saying “good morning” in Arabic only got me so far. A safe space to get things wrong before you do it for real.',
    did:'Concept, product design and development, on my own.', by:'Built with Gemini and Google AI Studio.',
    media:[{ youtube:'BIZWTvgh4OU', date:'2025-11-09', w:1280, h:720, alt:'Rehearsal: the demo' }], links:[['The whole story on Devpost','https://devpost.com/software/rehearsal']] },

  { id:'latrobe-campus', slug:'la-trobe-18707-steps',
    title:'Steps Do the Talking', client:'La Trobe University', year:2025, type:['Campaigns & outdoor'], where:'Australia', place:[1,60,36,50],
    cover:[pic('home/latrobe-campus.jpg',1500,1000,'Roadside billboard: a step counter beside the campus from above')], pair:['a campus','a step counter'],
    about:'Australia’s largest metro uni campus. How large is that? Let the steps tell you.',
    did:'Idea, copy and art direction.',
    by:'Final artwork by the La Trobe design production team.',
    resultTitle:'Since then',
    result:'It began as one short project. Many steps later, we’re still working together, on and off.',
    media:[pic('latrobe-billboard.jpg',1600,1067,'The billboard beside a road')], caseUrl:'latrobe-campus.html' },

  { id:'days-before', slug:'days-before-getting-hired', own:true,
    title:'Days Before Getting Hired', client:'Website & zines', year:2019, type:['Books & zines','Interactive'], where:'Australia', place:[2,0,36,54],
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

  { id:'evoto', slug:'evoto-launch-film',
    title:'Your Standard, Our Standard', client:'Evoto', year:2026, type:['Film & TVC'], where:'United States', place:[2,44,52,0],
    cover:[pic('home/evoto.webp',1141,642,'Film still: Your Standard, Our Standard')], pair:['AI','the photography community'],
    about:'A launch film for photographers, made with photographers. They’d love to spend less time retouching, but it’s still their name on the photo. So the promise is simple: saving time shouldn’t mean lowering your standards. Premiered at Evoto’s product launch.',
    did:'Art direction and copywriting, from concept to delivery in two weeks.',
    by:'With Peter Hurley, Mark Wallace and Lindsay Adler.',
    media:[{ youtube:'A3onoKCc_N8', date:'2026-09-22', w:1280, h:720, alt:'Your Standard, Our Standard: the film' }], caseUrl:'evoto.html' },

  { id:'chadan', slug:'chadan-land', own:true, org:'ChaDan Land',
    title:'ChaDan Land', client:'Brand identity', year:2026, type:['Branding & graphics'], where:'China', place:[3,0,56,0],
    cover:[pic('projects/chadan-logo.jpg',1800,1125,'The logo: a yellow C and a green D, two faces looking at each other')], pair:['two letters','a whole community'],
    about:'ChaDan is a career community in China, built around real conversations about work. With more classes, content and events, it needed a brand that could hold them all together. I turned the C and the D into two faces in conversation. Taken apart, they become a system that frames people, stories and ideas.',
    did:'Logo, brand guidelines, event poster and newspaper.', by:'Event photos by Plug and Play China.',
    resultTitle:'Now', result:'Rolling out across ChaDan’s online channels and events.',
    media:[pic('projects/chadan-logo.jpg',1800,1125,'The logo: a yellow C and a green D, two faces looking at each other'), pic('projects/chadan-guide.jpg',1800,1013,'Cover of the brand guidelines: the line of the face, very large, on green'), pic('projects/chadan-mean.jpg',1800,1013,'From the guidelines: what the logo means. C and D, two faces talking, and more than one point of view'), pic('projects/chadan-kit.jpg',1800,1013,'From the guidelines: the C and the D taken apart, framing a podcast and a group photo'), pic('projects/chadan-poster.jpg',956,1700,'Event poster, framed by a piece of the C and a piece of the D'), pic('projects/chadan-event.jpg',1280,853,'Everyone at the event, many of them holding up the newspaper'), pic('projects/chadan-paper.jpg',956,1700,'The ChaDan newspaper on my lap')], links:[['About the event, in Chinese','https://mp.weixin.qq.com/s/jDC6Uhb9cYYjeXbOE6JolA']] },

  { id:'latrobe-students', slug:'la-trobe-picture-your-future',
    title:'Picture Your Future', client:'La Trobe University', year:2025, type:['Campaigns & outdoor'], where:'Everywhere else', place:[3,70,20,60],
    cover:[pic('home/latrobe-students.jpg',800,1000,'One student in focus in a blurred crowd')], pair:['international students','their future selves'],
    about:'People study abroad for a better future, so we let them see it. Each student is the main character, already standing in the kind of place they could work one day. Made for international students, mainly in Asia, for paid digital ads.',
    did:'Concept and art direction of the key visuals.',
    by:'This is my creative draft. It was then shot for real, with the final design by the design team.',
    media:[pic('latrobe-kv1.jpg',1080,1350,'Business'), pic('latrobe-kv2.jpg',1080,1350,'Business Analytics'), pic('latrobe-kv3.jpg',1080,1350,'Health'), pic('latrobe-kv4.jpg',1080,1350,'Cybersecurity')], caseUrl:'latrobe-students.html' },

  { id:'air-swimming', slug:'air-swimming', own:true, app:true,
    title:'Air Swimming', client:'Put your head in the water', year:2026, type:['Interactive'], where:'Everywhere else', place:[4,4,34,80],
    cover:[{ video:'assets/cases/swim-loop.mp4', poster:'assets/cases/swim-poster.jpg', w:1280, h:720, alt:'xyxy as a figure made of dots, swimming in a sea of dots as small birds fly by' }], pair:['swimming','staying dry'],
    about:'“Put your head in the water,” someone told me on the ferry to Geelong. I couldn’t swim yet, so I made a sea on land. Step in front of your camera and you’re in: when you move, the swimmer on screen moves too. You don’t have to look good. Just swim, any way you like.',
    did:'Concept, motion interaction design and development.', resultTitle:'Since then', result:'I learned to swim in 2026. For real, in water.',
    by:'Also inspired by BTS’s “SWIM”. Built with Claude.', tip:'Camera access required. Your image stays on your device.',
    media:[{ video:'assets/cases/swim-dive.mp4', poster:'assets/cases/swim-dive.jpg', loop:true, w:1280, h:720, alt:'An empty sea made of dots. xyxy wades in, swims, puts her head under and is gone' }], links:[['Go for a swim','swim.html'], ['Watch me swim, on Instagram','https://www.instagram.com/reel/DWTSQ_rjUCm/']] },

  { id:'hufu', slug:'porsche-hufu',
    title:'Match the Hu-fu', client:'Porsche', year:2022, type:['Interactive','Branding & graphics'], where:'China', place:[4,42,54,0],
    cover:[pic('tiger-4.jpg',1920,1080,'Two illustrated tigers, each leaping over a Porsche Macan')], pair:['a German sports car','Chinese New Year'],
    about:'Macan means tiger, and 2022 was the Year of the Tiger. A good excuse to bring back the hu-fu, a bronze tiger in two halves: in ancient China, you matched them to command an army. We turned it into a game and a New Year gift box. Match the halves, unlock your fortune.',
    did:'Came up with the idea and how the game works, led the art direction, and designed the New Year gift box.',
    result:'2.5 times the interactions of the year before.',
    media:[pic('tiger-4.jpg',1920,1080,'Two illustrated tigers, each leaping over a Porsche Macan'), pic('tiger-0.jpg',1269,818,'A real hu-fu: a bronze tiger with gold characters along its back',{ size:.6, cap:'Reference: a real hu-fu' }), { video:'assets/cases/macan-loop.mp4', poster:'', loop:true, w:960, h:720, alt:'The game on a phone' }, { video:'assets/cases/porsche-hufu-story.mp4', poster:'assets/img/projects/porsche-hufu-story.jpg', loop:true, w:750, h:1334, alt:'The WeChat story: a bronze tiger, a painted tiger, six cards to swipe and a gift box', cap:'On WeChat' }, pic('tiger-1.jpg',1920,1080,'Game screens'), pic('tiger-2.jpg',1920,1080,'Six tiger cards'), pic('tiger-3.jpg',1920,1080,'New Year gift box')], links:[['What is a hu-fu?','https://en.wikipedia.org/wiki/Tiger_tally'], ['See it on WeChat','https://mp.weixin.qq.com/s/StN4s_Qq_ot8tJ3stDAj7A']], caseUrl:'tiger.html' },

  { id:'type-instrument', slug:'type-instrument', own:true, app:true,
    title:'Type Instrument', client:'A letter you can hear', year:2026, type:['Interactive'], where:'Everywhere else', place:[5,0,48,0],
    cover:[{ video:'assets/cases/type-loop.mp4', poster:'assets/cases/type-poster.jpg', w:1188, h:750, alt:'A letter being typed, every key turning into a chord below it' }], pair:['typing','composing'],
    about:'I wanted to give my friends songs, so I made a letter you can play. As you type, your words turn into music. Every pause leaves a little space, and even the words you delete leave a trace. Your friend hears it first, and reads it at the end.',
    did:'Concept, interaction design and development.', by:'Built with Codex.',
    media:[{ video:'assets/cases/type-loop.mp4', poster:'assets/cases/type-poster.jpg', loop:true, w:1188, h:750, alt:'A letter being typed, every key turning into a chord below it' }], links:[['Write a letter','type_instrument.html'], ['How it started, on Instagram','https://www.instagram.com/reel/Ddx1hzvNVYv/']] },

  { id:'happiness', slug:'happiness',
    title:'Happiness', client:'Signal × VicHealth', year:2020, type:['Film & TVC'], where:'Australia', place:[5,62,30,70],
    cover:[{ src:'assets/img/home/happiness.webp', motion:'assets/img/happiness2.gif', w:520, h:293, alt:'The back of a head on turquoise: Remember your own feelings' }], pair:['a real smile','a pretend one'],
    about:'What could a gender equal future look like? A short film made in three days, screened at Signal and Bunjil Place Plaza until 2022.',
    did:'Conceived, directed and edited. My first time directing.', by:'With filmmakers Kate Lefoe and Hannah Moore.',
    media:[{ youtube:'itYcwFh0dp0', date:'2020-01-24', w:1280, h:720, alt:'Happiness: the film' }], caseUrl:'Happiness.html' },

  { id:'yifei', slug:'porsche-yifei-ye',
    title:'Yifei Ye: Dreamers. On.', client:'Porsche', year:2023, type:['Film & TVC'], where:'China', place:[6,38,58,0],
    cover:[pic('projects/yifei.jpg',1500,641,'A racing driver’s eyes through an open helmet')], pair:['a brand’s spirit','a driver’s story'],
    about:'One global campaign. Each market told a story about chasing a dream. In China, ours was about racing driver Yifei Ye. Not everyone follows endurance racing, so I started with a question anyone would ask. Le Mans is 24 hours long. What do you think about for 24 hours?',
    did:'Developed the concept, wrote the script and led the art direction. Refined the wording with our copywriter. The new concept was approved in one round.',
    media:[{ video:'assets/img/YYF.mp4', poster:'assets/img/projects/yifei.jpg', w:1920, h:1080, alt:'Yifei Ye: Dreamers. On.' }], links:[['See it on WeChat','https://mp.weixin.qq.com/s/UzNUp7RnZKhVYKFA70l5kg']], caseUrl:'YYF.html' },

  { id:'latrobe-short', slug:'la-trobe-in-short',
    title:'In Short, Study at La Trobe University', client:'La Trobe University', year:2025, type:['Campaigns & outdoor'], where:'Everywhere else', place:[6,6,24,40],
    cover:[pic('projects/latrobe-short-1.jpg',1080,1350,'A chat over a photo of students laughing on the grass. How is it there? Is it worth going? Two long voice messages. In short, study at La Trobe University')], pair:['a chat between friends','choosing a university'],
    about:'Choosing a university often starts with a chat with someone you trust. So I made that chat the ad. It’s one template for international students everywhere: each market swaps in its own language and its own chat app, and the idea stays the same. The version shown here is for China.',
    did:'The original idea, the template and the art direction.',
    result:'Chosen by La Trobe for its international markets.',
    media:[pic('projects/latrobe-short-1.jpg',1080,1350,'A chat over a photo of students laughing on the grass. How is it there? Is it worth going? Two long voice messages. In short, study at La Trobe University'), pic('projects/latrobe-short-2.jpg',1080,1350,'The same chat on plain grey, answered with one voice message and a group photo')] },

  { id:'her-window', slug:'xiangyi-and-her-window', own:true,
    title:'Xiangyi and Her Window', client:'Book', city:'Melbourne', year:2017, type:['Books & zines'], place:[7,0,20,72], half:true,
    cover:[pic('home/her-window.jpg',1300,975,'Cream book cover with a small photograph of a window')], pair:['a window','Melbourne'],
    about:'Where I lived as a student in Melbourne. A small book about how a place shapes you, and how you learn to live in it.',
    did:'Writing, pictures, editing, layout and making the book.',
    media:book('placebook','Xiangyi and Her Window'), caseUrl:'PlaceBook.html', links:[['Five years later: Xiangyi and 2501','#2501']] },

  { id:'2501', slug:'xiangyi-and-2501', own:true,
    title:'Xiangyi and 2501', client:'Book', city:'Shanghai', year:2022, type:['Books & zines'], place:[7,25,20,72], half:true,
    cover:[pic('home/2501.jpg',1300,975,'Matching cream book cover with a small photograph of a room')], pair:['a room','Shanghai'],
    about:'My first home in Shanghai, after moving back from Melbourne. Same question, new room.',
    did:'Writing, pictures, editing, layout and making the book.',
    media:book('2501','Xiangyi and 2501'), caseUrl:'2501.html', links:[['Five years earlier: Xiangyi and Her Window','#her-window']] },

  { id:'vans', slug:'vans-family', org:'Vans',
    title:'Checkerboard Memory Game', client:'Vans Family', year:2022, type:['Interactive','Branding & graphics'], where:'China', place:[7,54,42,0],
    cover:[pic('home/vans.jpg',1300,731,'Round stickers, one for each day of the week')], pair:['a classic pattern','a playful game'],
    about:'The Chinese name, 格局翻一番, is one long pun: think bigger, flip the checks, double your luck. So the Vans checkerboard became a memory game, and its characters moved out into gifts and chat stickers.',
    did:'Led the look and designed the UI/UX. Came up with the chat sticker ideas, and directed all the illustrations from sketches to final artwork.',
    by:'All illustrations drawn by the external illustrator.',
    media:[pic('projects/vans-game-1.jpg',2200,911,'The game, from start screen to matching'), pic('projects/vans-game-2.jpg',2200,909,'Four street scenes to collect and share'), pic('projects/vans-form.jpg',1300,1290,'Joining the Vans family: the sign-up form',{ size:.8 }), pic('vans.004.jpeg',1920,1080,'Day-of-the-week stickers',{ size:.8 }),
      { stack:[sticker(9,'Chat sticker: a shoe waving the Vans Family flag'), sticker(1,'Chat sticker: a shoe hugging itself'), sticker(2,'Chat sticker: my mind is a blank checkerboard')] },
      { stack:[sticker(3,'Chat sticker: a shoe lying down, confused'), sticker(5,'Chat sticker: sending love'), sticker(4,'Chat sticker: let’s all go home')] },
      { stack:[sticker(6,'Chat sticker: a shoe covering its mouth'), sticker(8,'Chat sticker: a shoe juggling'), sticker(7,'Chat sticker: a Vans shoebox')] }],
    caseUrl:'vans.html' },

  { id:'vivo', slug:'vivo-empower-every-perspective',
    title:'Empower Every Perspective', client:'vivo', year:2022, type:['Campaigns & outdoor'], where:'Everywhere else', place:[8,0,56,0],
    cover:[pic('projects/vivo-kv.jpg',1880,1070,'One concert, put together from dozens of overlapping photos, with two vivo phones in front')], pair:['one concert','everyone who was there'],
    about:'Every camera campaign promises a better picture. What if the best picture of a concert belonged to everyone? For vivo’s X70 Pro+, we proposed a film made from everybody’s view of the same night, from backstage to the street outside. Tag vivo on Instagram, and your view joins the story. Made for Europe and Southeast Asia.',
    did:'Idea and art direction.', by:'Words with our copywriter.',
    result:'We won the pitch. The film was never shot, so this is a concept demo, rebuilt from our deck with reference photos.',
    media:[pic('projects/vivo-kv.jpg',1880,1070,'Key visual: one concert, put together from dozens of overlapping photos, with two vivo phones in front',{ cap:'Key visual' }), { video:'assets/cases/vivo-perspective.mp4', poster:'assets/img/projects/vivo-moving.jpg', loop:true, w:1280, h:720, alt:'The idea in motion: photos appear one by one, from the dressing room to the stage, the crowd and the street outside, end up inside one phone, and start again', cap:'Concept demo' }, pic('projects/vivo-stories.jpg',1360,1125,'Two phones. In vivo’s story, one photo is tapped and shows a name. The next screen is that person’s own story, with vivo tagged',{ cap:'Instagram stories' })], caseUrl:'vivo.html' },

  { id:'keep-scrolling', slug:'porsche-keep-scrolling',
    title:'Keep Scrolling', client:'Porsche', year:2021, when:'2021 to 2023', type:['Branding & graphics'], where:'China', place:[8,68,18,60],
    cover:[pic('projects/porsche-moby.jpg',750,1334,'Moby Dick: a 1978 race car under big blue and red stripes')], pair:['a thumb','a race track'],
    about:'WeChat stories are read one thumb at a time, so I let the scroll tell the story. Six of them for Porsche, from a famous Le Mans race car to an astronaut who drove on the moon. Each story gave the thumb something to do: scroll, tap or swipe.',
    did:'Design, layout and animation, from the first frame to the last scroll.', by:'The rabbit was drawn by an illustrator.',
    media:[{ video:'assets/cases/porsche-moby.mp4', poster:'assets/img/projects/porsche-moby.jpg', loop:true, w:750, h:1334, alt:'Moby Dick: close-ups of a race car, the title, then the whole story from top to bottom', cap:'Moby Dick, the 935/78 race car' }, { video:'assets/cases/porsche-gts.mp4', poster:'assets/img/projects/porsche-gts.jpg', loop:true, w:750, h:1334, alt:'Photos land on a table, one by one. A tap, and the GTS story rolls out', cap:'The GTS range. Tap, and it rolls out' }, { video:'assets/cases/porsche-gt.mp4', poster:'assets/img/projects/porsche-gt.jpg', loop:true, w:750, h:1334, alt:'Race cars turn from frame to frame, then the GT story scrolls by', cap:'The GT range' }, { video:'assets/cases/porsche-moonwalker.mp4', poster:'assets/img/projects/porsche-moonwalker.jpg', loop:true, w:750, h:1334, alt:'Four buttons light up. Each one compares the moon rover with the Taycan', cap:'A moonwalker tries the Taycan' }, { video:'assets/cases/porsche-taycan.mp4', poster:'assets/img/projects/porsche-taycan.jpg', loop:true, w:750, h:1334, alt:'A scanner draws a mystery car. Scroll down: it is the Taycan', cap:'April Fools’ Day, the Taycan' }, { video:'assets/cases/porsche-rabbit.mp4', poster:'assets/img/projects/porsche-rabbit.jpg', loop:true, w:750, h:1334, alt:'A 911 and a giant rabbit, then a red envelope', cap:'Year of the Rabbit, a red envelope' }] },

  { id:'goat-farm', slug:'mietropolis-farm', own:true, org:'Mietropolis Farm',
    title:'Mietropolis Farm', client:'Brand identity', year:2025, type:['Branding & graphics'], where:'China', place:[9,42,54,0],
    cover:[pic('projects/goat-farm.jpg',1800,1125,'Three goats in a row on green: one with yellow boots, one with a big brown bow, one with glasses and a bird on its back')], pair:['a goat farm','a family weekend'],
    about:'A farm of little black goats, planned as a weekend getaway for families. Instead of putting a goat on the logo and stopping there, I turned three of them into the brand’s own cast. Each has a personality, and together they give the farm a voice, from the sign to the coffee cup.',
    did:'Logo, character design, illustration and brand guidelines.', by:'The goats’ names and personalities came from the farm. The mug, bag, cup and sign are mock-ups.',
    media:[pic('projects/goat-farm.jpg',1800,1125,'Three goats in a row on green: one with yellow boots, one with a big brown bow, one with glasses and a bird on its back'), pic('projects/goat-trio.jpg',1800,1125,'Meet the goats: Blackie the captain, Jocky who runs the café, and Dr. Gu the naturalist, each with a scribble'), pic('projects/goat-logo.jpg',1800,1125,'The farm logo and the café logo: a smiling black goat on green'), pic('projects/goat-things.jpg',1800,1125,'Mock-ups: a mug, a tote bag, a coffee cup and a hanging sign')] },

  { id:'moon', slug:'the-dog-that-chases-the-moon', personal:true,
    title:'The Dog That Chases the Moon', client:'Music video', year:2020, type:['Film & TVC'], where:'China', place:[9,4,30,90],
    cover:[pic('projects/moon.jpg',1280,720,'A woman holding a kite reel inside a round moon, with painted clouds and song lyrics around her')], pair:['a dog','the moon'],
    about:'We’re always chasing something, and we forget to look up. Maybe the moon has been there the whole time. So I invited the people around me into a game, and it became the video for a song by Qilong Ma.',
    did:'Idea, story, casting and directing. I also drew the animation at the end, by hand.', by:'Filmed and edited by BingLun.',
    media:[{ youtube:'S4kg-kKSL5k', date:'2020-12-10', w:1280, h:720, alt:'The Dog That Chases the Moon: the music video' }], caseUrl:'moon.html' },

  { id:'summer', slug:'porsche-life-is-short',
    title:'Life Is Short, Days Are Long', client:'Porsche', year:2022, type:['Campaigns & outdoor','Film & TVC'], where:'China', place:[10,0,58,0],
    cover:[pic('projects/summer-red.jpg',1500,1000,'A glowing billboard on a dark building, the sunset behind the car stretched into lines')], pair:['a summer day','a longer moment'],
    about:'How do you make summer more summer? Stretch it. Moments pulled into long lines, until a short season feels long. On billboards, in film and in a WeChat story you could stretch with a swipe.',
    did:'Art direction and copywriting, including my first line in English.',
    media:[pic('projects/summer-red.jpg',1500,1000,'Billboard: sunset'), { video:'assets/cases/porsche-summer-story.mp4', poster:'assets/img/projects/porsche-summer-story.jpg', loop:true, w:750, h:1334, alt:'A swipe pulls each summer photo into long lines, and a car drives out of them', cap:'On WeChat: swipe, and summer stretches' }, pic('projects/summer-green.jpg',1500,1000,'Billboard: forest'), pic('projects/summer-blue.jpg',1500,1000,'Billboard: sea'), pic('projects/summer-line.jpg',1600,808,'Life is short. Days are long.'), pic('projects/summer-car.jpg',1600,891,'Key visual'), { video:'assets/img/summer-1.mp4', w:1920, h:1080, alt:'The film' }], links:[['See it on WeChat','https://mp.weixin.qq.com/s/g5GtF3y9aKsBYj5ky7tdtQ']], caseUrl:'summer.html' },

  { id:'infinix', slug:'infinix-hot-60',
    title:'HOT 60 Series', client:'Infinix', year:2025, type:['Film & TVC'], where:'Everywhere else', place:[10,70,22,110],
    cover:[{ video:'assets/img/slim3.mp4', poster:'assets/img/home/infinix.webp', w:720, h:1280, crop:'1/1', alt:'A phone slides out of a house of cards, and nothing falls' }], pair:['a phone','the meaning of thin'],
    about:'One phone, many countries, many languages. So we used none. A bookmark, a paper balloon, a house of cards: you see how thin it is, wherever you are.',
    did:'Art direction. Made as a social module any market could pick up and post, especially the ones without a production team of their own.',
    by:'Produced by an external studio.',
    media:[{ video:'assets/img/slim3.mp4', loop:true, w:720, h:1280, alt:'House of cards' }, { video:'assets/img/slim1.mp4', loop:true, w:720, h:1280, alt:'Bookmark' }, { video:'assets/img/slim2.mp4', loop:true, w:720, h:1280, alt:'Paper balloons' }], caseUrl:'slim.html' },

  { id:'snatches', slug:'rmit-snatches', org:'RMIT University',
    title:'Snatches', client:'RMIT', year:2020, type:['Branding & graphics'], where:'Australia', place:[11,4,18,60],
    cover:[pic('projects/snatches-poster.jpg',1131,1600,'Poster: rows of round keys, each drawn as something from 2020, from face masks to a frozen video call')], pair:['a keyboard','the whole of 2020'],
    about:'When RMIT’s night of short works moved online in 2020, a keyboard felt like the right stage. Each key is a little story from a year spent behind screens. Yes, toilet paper too.',
    did:'Idea and illustration, for the poster, social media and the T-shirt.',
    media:[pic('projects/snatches-poster.jpg',1131,1600,'Poster: rows of round keys, each drawn as something from 2020, from face masks to a frozen video call'), pic('projects/snatches-tee.jpg',640,852,'The drawing in black on a white T-shirt'), pic('projects/snatches-ins.jpg',1080,1080,'The square version for Instagram')] },

  { id:'spaceship', slug:'save-spaceship-earth', org:'RMIT Design Archives',
    title:'Save Spaceship Earth', client:'Exhibition, RMIT Design Archives', year:2018, type:['Interactive'], where:'Australia', place:[11,32,30,0],
    cover:[pic('project-3.jpg',2400,1350,'The exhibition entrance: a lit window full of coloured balls')], pair:['a dinner table','the planet'],
    about:'In 1971, the Jigsaw Factory, an Australian design studio, turned big ideas into play for children. Our exhibition borrowed that spirit for the environment. The problem feels too big, so we made it something you can sit down at, touch and talk about.',
    did:'Helped shape the overall idea, and worked with the installation teams on direction and planning. The dinner table started with my concept.', by:'Curated by students of RMIT’s Master of Communication Design, with the RMIT Design Archives.',
    media:[pic('project-3.jpg',2400,1350,'The exhibition entrance: a lit window full of coloured balls'), pic('project-3-3.jpg',1800,1013,'A dinner table set with sushi and paper flowers, and a menu standing in the middle'), pic('project-3-2.jpg',1800,1013,'Inside the exhibition: a cardboard tree stump, a tower of plastic and questions on the glass'), pic('project-3-4.jpg',1800,1013,'The exhibition posters in purple, yellow and orange'), pic('project-3-1.jpg',1800,1013,'Posters along the corridor')], caseUrl:'SaveSpaceshipEarth.html' },

  { id:'flyline', slug:'porsche-fly-line-bangs', concept:true,
    title:'Fly-line Bangs', client:'Porsche, concept', year:2024, type:['Campaigns & outdoor'], where:'China', place:[11,72,24,90],
    cover:[pic('home/flyline.jpg',960,540,'A sharply cut fringe with the words Fly-line Bangs')], pair:['Porsche','fashion'],
    about:'The 911 has a line everyone knows, from roof to tail. We turned it into a haircut, as a concept for Shanghai Fashion Week.',
    did:'Started the idea. Led concept, visual story and copy.',
    media:[pic('enhance.007.jpeg',960,540,'Title slide: Fly-line Bangs'), pic('enhance.005.jpeg',960,540,'How hairstyles have marked social change'), pic('enhance.010.jpeg',960,540,'Phase 1: celebrity endorsement'), pic('enhance.011.jpeg',960,540,'Phase 1: fashion brand collaboration'), pic('enhance.012.jpeg',960,540,'Phase 2: the Fly-line Bangs salon'), pic('enhance.013.jpeg',960,540,'Phase 2: the photo booth'), pic('enhance.014.jpeg',960,540,'Phase 2: the social media wall')],
    caseUrl:'Fly-lineBangs.html' },

  { id:'drawn-in', slug:'drawn-in', personal:true,
    title:'Drawn In', client:'Illustration posters', year:2025, when:'2020 and 2025', type:['Branding & graphics'], where:'China', place:[12,0,30,0],
    cover:[pic('projects/drawn-ikea-2.jpg',748,1183,'IKEA poster: a drawn family climbing on a real toy box and riding a wooden train',{ crop:'2/3' }), pic('projects/drawn-chadan-1.jpg',1000,1414,'ChaDan poster: a woman at a laptop, CVs flying everywhere',{ crop:'2/3' })], pair:['a toy train','a job offer'],
    about:'Two very different briefs, one way in: turn an idea into a small world people can step into. For IKEA, it was playing at home over Chinese New Year. For ChaDan, it was making job hunting, asking for a raise and networking feel a little less scary.',
    did:'Illustration and layout.', by:'IKEA was a pitch by the team at Wieden+Kennedy Shanghai.',
    media:[pic('projects/drawn-ikea-2.jpg',748,1183,'IKEA poster: a drawn family climbing on a real toy box and riding a wooden train',{ cap:'IKEA: “Play your way home with your little one”' }), pic('projects/drawn-ikea-1.jpg',748,1183,'IKEA poster: a drawn father and daughter pointing at a toy dinosaur',{ cap:'IKEA' }), pic('projects/drawn-ikea-3.jpg',748,1183,'IKEA poster: two furry drawn hands playing with a wooden railway',{ cap:'IKEA' }), pic('projects/drawn-chadan-1.jpg',1000,1414,'ChaDan poster: a woman at a laptop, CVs flying everywhere',{ cap:'ChaDan: “Your guide to job hunting and sending out CVs!”' }), pic('projects/drawn-chadan-2.jpg',1000,1414,'ChaDan poster: a man at a messy desk with his head in his hands, under a light bulb',{ cap:'ChaDan: “Ask for more. Then a little more!”' }), pic('projects/drawn-chadan-3.jpg',1000,1414,'ChaDan poster: two people giving each other a high five',{ cap:'ChaDan: “Everyone talks about networking. How do you actually do it?”' }), pic('projects/drawn-chadan-4.jpg',1000,1414,'ChaDan poster: a woman dancing on the last letter of the word Offer',{ cap:'ChaDan: “Beyond all the job hunting skills, it’s about mindset”' }), pic('projects/drawn-chadan-5.jpg',1000,1414,'ChaDan poster: a woman with a phone in each hand',{ cap:'ChaDan: “From brand ads to performance ads: cracking a career in mobile marketing”' }), pic('projects/drawn-chadan-6.jpg',1000,1414,'ChaDan poster: a person adding a piece to a giant jigsaw',{ cap:'ChaDan: “Anyone can get into AI: how to find your first AI job”' })] },

  { id:'ellie', slug:'ellie-slide', own:true, org:'Ellie Slide',
    title:'Ellie Slide', client:'Brand identity', year:2023, type:['Branding & graphics'], where:'China', place:[12,38,26,90],
    cover:[pic('home/ellie.jpg',1500,844,'A yellow pixel elephant leaping towards a crowd of elephants')], pair:['an elephant slide','a hometown'],
    about:'People in Xinyang, China, share a childhood memory: an elephant slide. I redrew it in pixels, as a brand for the local community. Old memory, new things to do with it: a mug, an event, or a real slide again.',
    did:'Brand strategy, identity and guidelines.',
    media:[pic('elephant.008.jpeg',1920,1080,'A yellow pixel elephant leaping towards a crowd of elephants'), pic('elephant.003.jpeg',1920,1080,'The real elephant slide in Xinyang, next to the pixel elephant it became'), pic('elephant.002.jpeg',1920,1080,'The elephant over the Chinese line: slide from childhood to a better tomorrow'), pic('elephant.011.jpeg',1920,1080,'The elephant as a real slide, with people sitting, reading and climbing on it'), pic('elephant.012.jpeg',1920,1080,'The pixel style on a mug and an umbrella'), pic('elephant.013.jpeg',1920,1080,'The elephant up close')], caseUrl:'elephant.html' },

  { id:'outdoors', slug:'outdoors-a-to-z', own:true,
    small:true, title:'Outdoors A to Z', client:'Travel zine', year:2018, type:['Books & zines'], where:'Australia', place:[12,70,26,20],
    cover:[pic('outdoors/intro.webp',1482,2048,'A small yellow zine hanging from a clip',{ crop:'3/4', pos:'50% 72%' }), pic('outdoors/intro-detail.webp',2000,2048,'Its first page up close, handwritten: From 9/3/2018 to 12/3/2018, I took an intro trip',{ crop:'3/4', pos:'48% 50%' })], pair:['the alphabet','four days outdoors'],
    about:'Four days outdoors, by someone who isn’t sporty.', did:'Writing, drawing and layout. Printed and handmade.',
    by:'Sold at the Melbourne Art Book Fair.',
    media:[{ flip:Array.from({ length:17 }, function(_, i){ return IMG + 'outdoors/page-' + i + '.jpg'; }), w:840, h:1400, alt:'The whole zine, turning its own pages' }, pic('outdoors/intro-detail.webp',2000,2048,'The introduction up close: a trip from 9 to 12 March 2018'), pic('outdoors/volleyball-gear.webp',1482,2048,'A volleyball net between two trees, and a camper loaded with labelled gear',{ crop:'3/5' }), pic('outdoors/croissant.webp',2000,2048,'C: The breakfast for the first morning is croissants!'), pic('outdoors/wasps-group.webp',1482,2048,'Wasps, and a group photograph',{ crop:'3/5' })] },

  { id:'liene', slug:'liene-nyu',
    title:'Stick, Explore, Welcome to NYU', client:'Liene', year:2026, type:['Campaigns & outdoor','Branding & graphics'], where:'United States', place:[13,10,26,0],
    cover:[pic('liene-kv.jpg',1800,1000,'Cut-paper lettering beside a campus map covered in stickers')], pair:['a sticker printer','a first day at NYU'],
    about:'A real booth on campus, built around a free NYU map and a sticker kit. Students made theirs on the spot, the printer showed off live, and everybody got lost a little less.',
    did:'Led creative direction and delivered every key visual, from the booth’s signage to maps, stickers and social.',
    result:'62.6K Instagram impressions from four posts, 2.5 times the estimate.',
    media:[pic('liene-kv.jpg',1800,1000,'Key visual'), pic('projects/liene-booth.jpg',1800,1350,'The booth at NYU Welcome: the campaign wall, maps and stickered merch, with two people talking in front'), pic('liene-story.jpg',1080,1920,'Social story with photographs from the day'), pic('liene-poster.jpg',1024,1280,'Poster')],
    links:[['See the booth on Instagram','https://www.instagram.com/reel/Dc-xztLNFNB/']], caseUrl:'liene.html' },

  { id:'google-earth', slug:'google-earth-book', personal:true,
    title:'My Journey to the Centre of Google Earth', client:'Book', year:2018, type:['Books & zines'], where:'Australia', place:[13,58,20,50],
    cover:[pic('home/google-earth.jpg',912,684,'White paperback standing upright')], pair:['an essay','the way you read it'],
    about:'An essay by Simon Sellars, printed the way I actually read it: falling asleep, checking my phone, waiting for messages. It looks like a GIF, but every frame is a page, printed on paper. Sold at the 2018 Melbourne Art Book Fair.',
    did:'Editorial concept and layout. Self-published.', by:'Made in Stuart Geddes’ studio at RMIT. Essay republished with permission.',
    media:[pic('project-10-0.jpg',912,684,'The cover'), pic('project-10-1.gif',2039,1650,'Falling asleep while reading'), pic('project-10-2.gif',2039,1650,'Waiting for messages')], caseUrl:'PostDigitalBook.html' },

  { id:'esquire', slug:'porsche-esquire-718',
    title:'718 Boxster Style Edition', client:'Porsche and Esquire', org:'Porsche', year:2023, type:['Campaigns & outdoor'], where:'China', place:[14,0,52,0],
    cover:[pic('projects/esquire-1.jpg',1080,753,'A man jumps high next to a deep pink Porsche, a woman leaning on the door')], pair:['a sports car','a fashion magazine'],
    about:'For the 718 Boxster Style Edition, Porsche teamed up with Esquire to bring the sporty character of the car into the world of fashion. Together, we developed and produced a series of photographs and videos, taking the car from the city streets into the neon lights of the night.',
    did:'Art direction and production coordination. I worked between Porsche and Esquire, from the initial proposal and production brief to the shoot and final retouching. I helped choose the photographer, worked closely with them to shape the visual direction, and kept both sides aligned throughout production.', by:'With our creative director.',
    media:[pic('projects/esquire-1.jpg',1080,753,'A man jumps high next to a deep pink Porsche, a woman leaning on the door'), pic('projects/esquire-2.jpg',1080,753,'Three friends around the open car on a city street'), pic('projects/esquire-3.jpg',1080,753,'A man leaps over the back of the car'), pic('projects/esquire-4.jpg',750,1046,'The open car from above'), pic('projects/esquire-5.jpg',1080,753,'At night, a man in pink trousers jumps over the bonnet'), pic('projects/esquire-6.jpg',750,1046,'The car under a bridge at night, lit in pink'), pic('projects/esquire-7.jpg',1080,753,'The car on a rooftop, the city skyline behind'), pic('projects/esquire-8.jpg',1080,753,'Behind the wheel, in red and blue light')], links:[['See it on WeChat','https://mp.weixin.qq.com/s/C3w9ewmamS60-9tLnAKQVA']] },

  { id:'porsche-911', slug:'porsche-911-60th',
    title:'Nobody Needs It, Everybody Wants It', client:'Porsche', year:2023, type:['Film & TVC'], where:'China', place:[14,64,32,70],
    cover:[pic('projects/porsche-911.jpg',1500,937,'An orange Porsche 911 in front of a vintage bus')], pair:['a 60th birthday','a new audience'],
    about:'For the 911’s 60th anniversary in China, we went back to one of the brand’s own lines and told the story backwards: all the reasons nobody needs a 911, which is why everybody wants one.',
    did:'Came up with the reverse storytelling, and led the art direction.',
    by:'Copy refined by the team’s copywriter.',
    media:[{ video:'assets/img/Master_911_60th_0925.m4v', poster:'assets/img/projects/porsche-911.jpg', w:1920, h:1080, alt:'The 911 anniversary film' }], caseUrl:'Porsche911.html' },
  ];

  // Opening a project changes the address to /work/<slug>/, so every path has to be a full one
  var tag = typeof document !== 'undefined' && document.currentScript, root = tag && /^http/.test(tag.src) ? new URL('../../', tag.src).href : '';
  function full(o){ ['src', 'video', 'poster', 'motion'].forEach(function(k){ if (o[k]) o[k] = root + o[k]; }); if (o.flip) o.flip = o.flip.map(function(f){ return root + f; }); (o.stack || []).forEach(full); }
  window.XY_PROJECTS.forEach(function(p){ if (root) p.cover.concat(p.media).forEach(full); if (root) (p.links || []).forEach(function(l){ if (!/^(https?:|#)/.test(l[1])) l[1] = root + l[1]; }); p.url = root ? root + 'work/' + p.slug + '/' + (window.XY_INDEX || '') : '#' + p.id; });
})();
