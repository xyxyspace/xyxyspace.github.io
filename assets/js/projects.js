/* One record per project. Homepage order = order in this list (it is also the phone order).

   place  = [row, first column, width, drop]   columns out of 96, drop in px at a 1440 window
   cover  = one or two pictures: { src, w, h, crop, pos } or a silent loop { video, poster, w, h, crop }
   hat, pair = "As [hat], I connect the dots between [X] and [Y]."
   type   = what it is, for "Sort by" (can be several)
   where  = the market it was made for
   about  = one or two plain sentences: what is it, why
   did    = what I actually did
   by     = who else, when it matters
   result = what happened after, only when there is something real to say
   client = the small line under the title: the client's name, or what it is when there was no client
   city   = shown after opening, for the two window books
   media  = what you drag through: pictures, { video, poster }, { youtube },
            { stack } = small pictures on top of each other, { flip } = a book turning its own pages.
            size:.7 on any of them shows it smaller than its neighbours
   links   = where to see the real thing
   caseUrl = the older, longer page. Still online, just not linked from here
   small  = opens a little smaller
   Anything left out is simply not shown. */
(function(){
  var IMG = 'assets/img/';
  function pic(src, w, h, alt, more){ return Object.assign({ src:IMG + src, w:w, h:h, alt:alt }, more); }
  function book(folder, name){ var a = []; for (var i = 0; i < 21; i++) a.push(pic(folder + '/' + i + '.jpg', 1667, 1250, i ? name + ', spread ' + i : name + ', cover')); return a; }

  function zine(name, alt){ return { flip:[0,1,2,3,4].map(function(i){ return IMG + 'projects/zine-' + name + '-' + i + '.jpg'; }), ms:2000, w:1600, h:900, alt:alt }; }
  function sticker(n, alt){ return pic('vans-' + n + '.gif', 500, 500, alt); }

  window.XY_PROJECTS = [
  { id:'rehearsal', title:'Rehearsal', note:'Winner · Best of AI Studio, Cloud Run Hackathon', year:2025, type:['Interactive'], where:'Everywhere else', place:[1,0,56,0],
    cover:[{ video:'assets/cases/rehearsal-loop.mp4', poster:'assets/cases/rehearsal-poster.jpg', w:1280, h:720, alt:'Dropping the yellow Pegman into a street to start a conversation' }],
    hat:'a creative', pair:['Google Maps','the fear of speaking'],
    about:'Drop Pegman anywhere on Google Maps and talk to an AI local, in 37 languages. It started in Cairo, where I said “good morning” in Arabic about 800 times. A safe place to mess up before you do it for real.',
    did:'Idea, design and build, on my own.',
    media:[{ youtube:'BIZWTvgh4OU', w:1280, h:720, alt:'Rehearsal: the demo' }], links:[['The whole story on Devpost','https://devpost.com/software/rehearsal']] },
  { id:'latrobe-campus', title:'18,707 Steps', client:'La Trobe University', year:2025, type:['Campaigns & outdoor'], where:'Australia', place:[1,64,32,60],
    cover:[pic('home/latrobe-campus.jpg',1500,1000,'Roadside billboard: a step counter beside the campus from above')], hat:'art + copy', pair:['a campus','18,707 steps'],
    about:'Australia’s largest metro uni campus. How large is that? Let the steps tell you.',
    did:'Idea, copy and art direction.',
    by:'Final artwork by the La Trobe design production team.',
    result:'It began as one short project. Many steps later, we’ve been working together on and off for two years.',
    media:[pic('latrobe-billboard.jpg',1600,1067,'The billboard beside a road')], caseUrl:'latrobe-campus.html' },

  { id:'days-before', title:'Days Before Getting Hired', client:'Website & zines', year:2019, type:['Books & zines','Interactive'], where:'Australia', place:[2,0,42,84],
    cover:[pic('projects/dbgh-pink.jpg',1400,987,'A pink and blue zine about learning to swim, unfolded'), pic('projects/dbgh-home.jpg',1600,1138,'The website: blocks of colour, each with a number')],
    hat:'a creative', pair:['my job hunt','yours'],
    about:'The true story of me, an international student looking for creative work in Australia, and later in China. The website kept the stories and the numbers. The zines were my flyers: handmade, left around the city, and given as a thank-you to everyone who had a coffee with me. One boards a train, one jumps into the water. Feel the same.',
    did:'Everything: stories, illustration, zines, and my first website coded from zero.',
    by:'The website is an archive now, no longer updated.',
    result:'Another Chinese international student found it useful, and translated it for their own WeChat account.',
    media:[zine('pink','The pink zine, turning its own pages: learning to swim'), pic('projects/dbgh-pink.jpg',1400,987,'The same pink sheet, unfolded',{ size:.72 }), zine('yellow','The yellow zine, turning its own pages: squeezing onto a crowded train'), pic('projects/dbgh-yellow-crowd.jpg',1400,987,'The crowd, up close',{ size:.72 }),
      pic('projects/dbgh-home.jpg',1600,1138,'The website: a colour block for every chapter',{ size:.86 }), pic('projects/dbgh-diary.jpg',1600,1138,'The website: a diary entry about an interview that was not like an interview',{ size:.72 })],
    caseUrl:'DBGH.html', links:[['Website archive, 2019','https://daysbeforegettinghired.github.io/daysbeforegettinghired/index.html']] },
  { id:'evoto', title:'Your Standard, Our Standard', client:'Evoto', year:2026, type:['Film & TVC'], where:'United States', place:[2,50,46,0],
    cover:[pic('home/evoto.webp',1141,642,'Film still: Your Standard, Our Standard')], hat:'art + copy', pair:['AI','a photographer’s eye'],
    about:'A launch film for photographers, with photographers. It speaks to their standard first, because saving time should never mean lowering it. Shown at Evoto’s product launch, it set the tone for the brand in the US.',
    did:'Art direction and copywriting, from concept to delivery in two weeks.', by:'With Peter Hurley, Mark Wallace and Lindsay Adler.',
    media:[{ youtube:'A3onoKCc_N8', w:1280, h:720, alt:'Your Standard, Our Standard: the film' }], caseUrl:'evoto.html' },

  { id:'yifei', title:'Yifei Ye: Dreamers. On.', client:'Porsche', year:2023, type:['Film & TVC'], where:'China', place:[3,0,58,0],
    cover:[pic('projects/yifei.jpg',1500,641,'A racing driver’s eyes through an open helmet')], hat:'an art director', pair:['24 hours of Le Mans','not thinking'],
    about:'A global campaign: every market tells the dream through its own hero. Ours was Yifei Ye, at a race most people in China hardly know. So instead of talking about dreams, I started with plain curiosity. Le Mans is 24 hours long. What do you think about for 24 hours?',
    did:'Called in to help after several rounds had been turned down. Found the new way in, wrote the script and led the art direction. It sold in one round.',
    by:'Language refined with the team’s copywriter.',
    media:[{ video:'assets/img/YYF.mp4', poster:'assets/img/projects/yifei.jpg', w:1920, h:1080, alt:'Yifei Ye: Dreamers. On.' }], caseUrl:'YYF.html' },
  { id:'latrobe-students', title:'Picture Your Future', client:'La Trobe University', year:2025, type:['Campaigns & outdoor'], where:'Everywhere else', place:[3,72,20,40],
    cover:[pic('home/latrobe-students.jpg',800,1000,'One student in focus in a blurred crowd')], hat:'an art director', pair:['international students','their future selves'],
    about:'People study abroad for a better future, so we let them see it. Each student is the main character, already standing in the kind of place they could work one day. Made for international students, mainly in Asia, for paid digital ads.',
    did:'Concept and art direction of the key visuals.',
    by:'This is my creative draft. It was then shot for real, with the final design by the design team.',
    media:[pic('latrobe-kv1.jpg',1080,1350,'Business'), pic('latrobe-kv2.jpg',1080,1350,'Business Analytics'), pic('latrobe-kv3.jpg',1080,1350,'Health'), pic('latrobe-kv4.jpg',1080,1350,'Cybersecurity')], caseUrl:'latrobe-students.html' },

  { id:'her-window', title:'Xiangyi and Her Window', client:'Book', city:'Melbourne', year:2017, type:['Books & zines'], place:[4,0,20,72], half:true,
    cover:[pic('home/her-window.jpg',1300,975,'Cream book cover with a small photograph of a window')], hat:'a graphic designer', pair:['a window','Melbourne'],
    about:'Where I lived as a student in Melbourne. A small book about how a place shapes you, and how you learn to live in it.',
    did:'Everything.',
    media:book('placebook','Xiangyi and Her Window'), caseUrl:'PlaceBook.html', links:[['Five years later: Xiangyi and 2501','#2501']] },
  { id:'2501', title:'Xiangyi and 2501', client:'Book', city:'Shanghai', year:2022, type:['Books & zines'], place:[4,25,20,72], half:true,
    cover:[pic('home/2501.jpg',1300,975,'Matching cream book cover with a small photograph of a room')], hat:'a graphic designer', pair:['a room','Shanghai'],
    about:'My first home in Shanghai, after moving back from Melbourne. Same question, new room.',
    did:'Everything.',
    media:book('2501','Xiangyi and 2501'), caseUrl:'2501.html', links:[['Five years earlier: Xiangyi and Her Window','#her-window']] },
  { id:'vans', title:'Check, Double Check', client:'Vans Family', year:2022, type:['Interactive','Branding & graphics'], where:'China', place:[4,54,42,0],
    cover:[pic('home/vans.jpg',1300,731,'Round stickers, one for each day of the week')], hat:'an art director', pair:['a checkerboard','a memory game'],
    about:'The Chinese name, 格局翻一番, is one long pun: think bigger, flip the checks, double your luck. So the Vans checkerboard became a memory game, and its characters moved out into gifts and chat stickers.',
    did:'Led the look and designed the UI/UX, directing an external illustrator screen by screen. For the chat stickers: brainstormed the ideas, shaped the sketches, sold them to the client and signed off the final art.',
    by:'All illustrations drawn by the external illustrator.',
    media:[pic('projects/vans-game-1.jpg',2200,911,'The game, from start screen to matching'), pic('projects/vans-game-2.jpg',2200,909,'Four street scenes to collect and share'), pic('projects/vans-form.jpg',1300,1290,'Joining the Vans family: the sign-up form',{ size:.8 }), pic('vans.004.jpeg',1920,1080,'Day-of-the-week stickers',{ size:.8 }),
      { stack:[sticker(9,'Chat sticker: a shoe waving the Vans Family flag'), sticker(1,'Chat sticker: a shoe hugging itself'), sticker(2,'Chat sticker: my mind is a blank checkerboard')] },
      { stack:[sticker(3,'Chat sticker: a shoe lying down, confused'), sticker(5,'Chat sticker: sending love'), sticker(4,'Chat sticker: let’s all go home')] },
      { stack:[sticker(6,'Chat sticker: a shoe covering its mouth'), sticker(8,'Chat sticker: a shoe juggling'), sticker(7,'Chat sticker: a Vans shoebox')] }],
    caseUrl:'vans.html' },

  { id:'happiness', title:'Happiness', client:'Signal × VicHealth', year:2020, type:['Film & TVC'], where:'Australia', place:[5,0,36,0],
    cover:[{ src:'assets/img/home/happiness.webp', motion:'assets/img/happiness2.gif', w:520, h:293, alt:'The back of a head on turquoise: Remember your own feelings' }], hat:'a film director', pair:['a smile','the choice to say no'],
    about:'What could a gender equal future look like? A short film made in three days. It got the loudest response at its premiere, and screened at Signal and Bunjil Place Plaza until 2022.',
    did:'Conceived, directed and edited. My first time directing.', by:'With filmmakers Kate Lefoe and Hannah Moore.',
    media:[{ youtube:'itYcwFh0dp0', w:1280, h:720, alt:'Happiness: the film' }], caseUrl:'Happiness.html' },
  { id:'liene', title:'Stick, Explore, Welcome to NYU', client:'Liene', year:2026, type:['Campaigns & outdoor','Branding & graphics'], where:'United States', place:[5,43,20,96],
    cover:[pic('liene-kv.jpg',1800,1000,'Cut-paper lettering beside a campus map covered in stickers')], hat:'a creative lead', pair:['a sticker printer','a first day at NYU'],
    about:'A real booth on campus, built around a free NYU map and a sticker kit. Students made theirs on the spot, the printer showed off live, and everybody got lost a little less.',
    did:'Led creative direction and delivered every key visual, from the booth’s signage to maps, stickers and social.',
    result:'62.6K Instagram impressions from four posts, 2.5 times the estimate.',
    media:[pic('liene-kv.jpg',1800,1000,'Key visual'), pic('projects/liene-booth.jpg',1800,1350,'The booth at NYU Welcome: the campaign wall, maps and stickered merch, with two people talking in front'), pic('liene-story.jpg',1080,1920,'Social story with photographs from the day'), pic('liene-poster.jpg',1024,1280,'Poster')],
    links:[['See the booth on Instagram','https://www.instagram.com/reel/Dc-xztLNFNB/']], caseUrl:'liene.html' },
  { id:'flyline', title:'Fly-line Bangs', client:'Porsche, concept', year:2024, type:['Campaigns & outdoor'], where:'China', place:[5,70,26,30],
    cover:[pic('home/flyline.jpg',960,540,'A sharply cut fringe with the words Fly-line Bangs')], hat:'a creative', pair:['a Porsche','a haircut'],
    about:'In many markets, Porsche is a classic you inherit. In China, it’s a fashion icon first. So we took the famous line of the 911, from roof to tail, and turned it into a haircut, with Shanghai Fashion Week in mind.',
    did:'Started the idea. Led concept, visual story and copy.',
    media:[pic('enhance.007.jpeg',960,540,'Title slide: Fly-line Bangs'), pic('enhance.005.jpeg',960,540,'How hairstyles have marked social change'), pic('enhance.010.jpeg',960,540,'Phase 1: celebrity endorsement'), pic('enhance.011.jpeg',960,540,'Phase 1: fashion brand collaboration'), pic('enhance.012.jpeg',960,540,'Phase 2: the Fly-line Bangs salon'), pic('enhance.013.jpeg',960,540,'Phase 2: the photo booth'), pic('enhance.014.jpeg',960,540,'Phase 2: the social media wall')],
    caseUrl:'Fly-lineBangs.html' },

  { id:'infinix', title:'HOT 60 Series', client:'Infinix', year:2025, type:['Film & TVC'], where:'Everywhere else', place:[6,5,22,120],
    cover:[{ video:'assets/img/slim3.mp4', poster:'assets/img/home/infinix.webp', w:720, h:1280, crop:'1/1', alt:'A phone slides out of a house of cards, and nothing falls' }], hat:'an art director', pair:['a phone','a piece of paper'],
    about:'One phone, many countries, many languages. So we used none. A bookmark, a paper balloon, a house of cards: you see how thin it is, wherever you are.',
    did:'Art direction. Made as a social module any market could pick up and post, especially the ones without a production team of their own.',
    by:'Produced by an external studio.',
    media:[{ video:'assets/img/slim3.mp4', loop:true, w:720, h:1280, alt:'House of cards' }, { video:'assets/img/slim1.mp4', loop:true, w:720, h:1280, alt:'Bookmark' }, { video:'assets/img/slim2.mp4', loop:true, w:720, h:1280, alt:'Paper balloons' }], caseUrl:'slim.html' },
  { id:'summer', title:'Life Is Short, Days Are Long', client:'Porsche', year:2022, type:['Campaigns & outdoor','Film & TVC'], where:'China', place:[6,38,58,0],
    cover:[pic('projects/summer-red.jpg',1500,1000,'A glowing billboard on a dark building, the sunset behind the car stretched into lines')], hat:'art + copy', pair:['a summer day','a longer moment'],
    about:'How do you make summer more summer? Stretch it. Moments pulled into long lines, until a short season feels long. On billboards, and in film.',
    did:'Art direction and copywriting, including my first line in English.',
    media:[pic('projects/summer-red.jpg',1500,1000,'Billboard: sunset'), pic('projects/summer-green.jpg',1500,1000,'Billboard: forest'), pic('projects/summer-blue.jpg',1500,1000,'Billboard: sea'), pic('projects/summer-line.jpg',1600,808,'Life is short. Days are long.'), pic('projects/summer-car.jpg',1600,891,'Key visual'), { video:'assets/img/summer-1.mp4', w:1920, h:1080, alt:'The film' }], caseUrl:'summer.html' },

  { id:'hufu', title:'Match the Hu-fu', client:'Porsche', year:2022, type:['Interactive','Branding & graphics'], where:'China', place:[7,0,42,0],
    cover:[pic('home/hufu.jpg',1269,818,'Bronze tiger tally inlaid with gold characters')], hat:'an art director', pair:['a German sports car','Chinese New Year'],
    about:'A hu-fu is a bronze tiger in two halves. Match them and you command the army. Macan means tiger, and it was the Year of the Tiger, so we made it a game: match the halves, unlock your fortune.',
    did:'Came up with the idea and how the game works, led the art direction, and designed the New Year gift box.',
    result:'2.5 times the interactions of the year before. The client was so happy, they sent us a gift.',
    media:[pic('tiger-0.jpg',1269,818,'The original: a bronze hu-fu'), { video:'assets/cases/macan-loop.mp4', poster:'', loop:true, w:960, h:720, alt:'The game on a phone' }, pic('tiger-1.jpg',1920,1080,'Game screens'), pic('tiger-2.jpg',1920,1080,'Six tiger cards'), pic('tiger-4.jpg',1920,1080,'Tiger illustrations'), pic('tiger-3.jpg',1920,1080,'New Year gift box')], caseUrl:'tiger.html' },
  { id:'outdoors', small:true, title:'Outdoors A to Z', client:'Travel zine', year:2018, type:['Books & zines'], where:'Australia', place:[7,57,32,56],
    cover:[pic('outdoors/intro.webp',1482,2048,'A small yellow zine hanging from a clip',{ crop:'3/4', pos:'50% 72%' }), pic('outdoors/intro-detail.webp',2000,2048,'Its first page up close, handwritten: From 9/3/2018 to 12/3/2018, I took an intro trip',{ crop:'3/4', pos:'48% 50%' })],
    hat:'a graphic designer', pair:['the alphabet','four days outdoors'],
    about:'Four days outdoors, by someone who isn’t sporty.',
    did:'Written, illustrated and designed by xyxy.',
    media:[{ flip:Array.from({ length:17 }, function(_, i){ return IMG + 'outdoors/page-' + i + '.jpg'; }), w:840, h:1400, alt:'The whole zine, turning its own pages' }, pic('outdoors/intro-detail.webp',2000,2048,'The introduction up close: a trip from 9 to 12 March 2018'), pic('outdoors/volleyball-gear.webp',1482,2048,'A volleyball net between two trees, and a camper loaded with labelled gear',{ crop:'3/5' }), pic('outdoors/croissant.webp',2000,2048,'C: The breakfast for the first morning is croissants!'), pic('outdoors/wasps-group.webp',1482,2048,'Wasps, and a group photograph',{ crop:'3/5' })] },

  { id:'google-earth', title:'My Journey to the Centre of Google Earth', client:'Book', year:2018, type:['Books & zines'], where:'Australia', place:[8,0,22,64],
    cover:[pic('home/google-earth.jpg',912,684,'White paperback standing upright')], hat:'a graphic designer', pair:['Google Earth','a printed page'],
    about:'An essay by Simon Sellars, printed the way I actually read it: falling asleep, checking my phone, waiting for messages. Sold at the 2018 Melbourne Art Book Fair.',
    did:'Everything but the essay.', by:'Made in Stuart Geddes’ studio at RMIT. Essay republished with permission.',
    media:[pic('project-10-0.jpg',912,684,'The cover'), pic('project-10-1.gif',2039,1650,'Falling asleep while reading'), pic('project-10-2.gif',2039,1650,'Waiting for messages')], caseUrl:'PostDigitalBook.html' },
  { id:'ellie', title:'Ellie Slide', client:'Identity proposal', year:2023, type:['Branding & graphics'], where:'China', place:[8,30,24,110],
    cover:[pic('home/ellie.jpg',1500,844,'A yellow pixel elephant leaping towards a crowd of elephants')], hat:'a graphic designer', pair:['an elephant slide','a hometown'],
    about:'Many of us grew up with an elephant slide. This one, in pixels, stands for a community brand in Xinyang, Henan.',
    did:'Brand strategy and design.',
    media:[pic('elephant.008.jpeg',1920,1080,'Elephants on the move'), pic('elephant.013.jpeg',1920,1080,'Up close'), pic('elephant.011.jpeg',1920,1080,'A slide for everyone'), pic('elephant.012.jpeg',1920,1080,'Mugs and umbrellas')], caseUrl:'elephant.html' },
  { id:'porsche-911', title:'Nobody Needs It, Everybody Wants It', client:'Porsche', year:2023, type:['Film & TVC'], where:'China', place:[8,62,34,0],
    cover:[pic('projects/porsche-911.jpg',1500,937,'An orange Porsche 911 in front of a vintage bus')], hat:'an art director', pair:['a 60th birthday','a new audience'],
    about:'The 911 turned 60, but in China a 60th birthday doesn’t sell a car. So we went back to a line from the brand’s own DNA and told the story in reverse: all the reasons nobody needs a 911, which is why everybody wants one.',
    did:'Came up with the reverse storytelling, and led the art direction.',
    by:'Copy refined by the team’s copywriter.',
    media:[{ video:'assets/img/Master_911_60th_0925.m4v', poster:'assets/img/projects/porsche-911.jpg', w:1920, h:1080, alt:'The 911 anniversary film' }], caseUrl:'Porsche911.html' }
  ];
})();
