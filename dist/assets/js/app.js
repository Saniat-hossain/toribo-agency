
(function(){
'use strict';
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var CONTACT={whatsapp:'8801790341967',email:'',phone:''}; /* fill in real values: whatsapp as digits with country code e.g. 8801XXXXXXXXX */
var ARROW='<svg viewBox="0 0 14 14" fill="none"><path d="M3 11L11 3M5 3h6v6" stroke="#050408" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var PATHS={"home": "/", "products": "/products/", "about": "/about/", "blog": "/blog/", "contact": "/contact/", "services": "/services/", "ai-automation": "/services/ai-automation/", "ai-avatar-video": "/services/ai-avatar-video/", "ai-commercial-ads": "/services/ai-commercial-ads/", "ai-search-visibility": "/services/ai-search-visibility/", "business-consultation": "/services/business-consultation/", "privacy-policy": "/privacy-policy/", "sms-terms": "/sms-terms/", "ai-voice-agent": "/services/ai-automation/ai-voice-agent/", "ai-chatbot": "/services/ai-automation/ai-chatbot/", "workflow-crm-automation": "/services/ai-automation/workflow-crm-automation/", "crm-lead-automation": "/services/ai-automation/crm-lead-automation/", "business-process-automation": "/services/ai-automation/business-process-automation/", "custom-ai-integrations": "/services/ai-automation/custom-ai-integrations/"};
function U(slug){return PATHS[slug]||'/';}
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
function btn(href,label,cls){return '<a class="btn '+(cls||'')+'" href="'+href+'">'+label+' <span class="dot">'+ARROW+'</span></a>';}

/* ================= DATA ================= */
var IC={
 automation:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="10" r="2.5"/><circle cx="15" cy="5" r="2.5"/><circle cx="15" cy="15" r="2.5"/><path d="M7.3 9l5.4-3M7.3 11l5.4 3"/></svg>',
 avatar:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="7" r="3.2"/><path d="M3.5 17c.8-3.2 3.3-5 6.5-5s5.7 1.8 6.5 5"/></svg>',
 ads:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4" width="15" height="12" rx="2.5"/><path d="M8.5 7.5v5l4-2.5z"/></svg>',
 search:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="9" r="5.5"/><path d="M13 13l4 4"/></svg>',
 consult:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16V4M3 16h14M7 12l3-3 3 2 4-5"/></svg>'
};
var SERVICES=[
 {id:'automation',slug:'ai-automation',n:'01',t:'AI Automation',s:'Connect your tools so repeated work runs on its own.',d:'We connect your forms, CRM, WhatsApp, Messenger, email and sheets so work moves on its own. Chatbots answer customers around the clock and CRM automation follows up every lead without manual effort.',b:['Workflow automation with n8n','AI chatbots for WhatsApp, Messenger and your website','CRM automation and lead follow-up'],tags:['n8n','WhatsApp','Messenger','CRM']},
 {id:'avatar',slug:'ai-avatar-video',n:'02',t:'AI Avatar Video Production',s:'A presenter on screen, without a studio, a crew or an actor.',d:'A presenter on screen without a studio, camera or actor. We script, produce and edit AI avatar videos for ads, product explainers and social media, in the language your customers speak.',b:['Script and voice-over','Avatar presenter videos for ads','Short edits for Reels, Shorts and TikTok'],tags:['Avatar video','Voice-over','Social ads']},
 {id:'ads',slug:'ai-commercial-ads',n:'03',t:'AI-Generated Commercial Ads',s:'More ads to test, made fast and finished by a designer.',d:'Ad creatives made with AI at a pace normal production cannot match. We build concepts, generate visuals and motion, and prepare variants you can test on your ad platforms.',b:['Image and video ad creatives','Creative variants for testing','A consistent brand look across every ad'],tags:['Image ads','Video ads','Creative testing']},
 {id:'search',slug:'ai-search-visibility',n:'04',t:'AI-Era Search Visibility',s:'Get found on Google and recommended in AI answers.',d:'People now find businesses through Google and through AI answers. We combine SEO, GEO (generative engine optimisation) and AEO (answer engine optimisation) so your business shows up in both.',b:['Technical and on-page SEO','GEO: being cited by AI assistants','AEO: clear answers that answer engines can use'],tags:['SEO','GEO','AEO']},
 {id:'consult',slug:'business-consultation',n:'05',t:'360° Business Consultation',s:'A clear AI roadmap for your whole business.',d:'We look at your whole business, find where AI saves the most time and money, and give you a clear roadmap with priorities, tools and costs. Then we help you carry it out.',b:['AI readiness review across teams','A prioritised automation roadmap','Team training and rollout support'],tags:['Strategy','Roadmap','Training']}
];
var PRODUCTS=[
 {id:'floxny',t:'Floxny',k:'Dental AI System',sub:'Workflow automation for dental practices',d:'Floxny brings 18 n8n modules together to automate routine work in a dental practice. In a demo, you can follow a workflow step by step and see where the front desk takes over.',stats:[['18','n8n modules'],['Live','floxny.com']],tags:['n8n','Dental','AI'],url:'https://floxny.com',link:'Visit floxny.com',flow:['Patient','AI reply','Booking','Reminder'],ic:IC.avatar},
 {id:'alaap',t:'Alaap CRM',k:'Automation CRM',sub:'Lead tracking and follow-up',d:'When a new lead comes in, your sales team needs to know who’s handling it and what happens next. Alaap CRM keeps enquiries, replies and follow-ups in one pipeline.',stats:[['Live','alaap-crm.vercel.app']],tags:['WhatsApp','Messenger','Lead management'],url:'https://alaap-crm.vercel.app',link:'Visit Alaap CRM',flow:['WhatsApp','Auto-reply','Lead','Follow-up'],ic:IC.automation},
 {id:'salon',t:'Salon AI Operating System',k:'All-in-one automation for salons',sub:'Appointment coordination',d:'From the first “Do you have a slot today?” to the day’s appointment schedule, Salon AI Operating System helps your front desk manage client enquiries and coordinate bookings. Your team can see who’s coming in, when they’re expected and which service they’ve booked.',stats:[['All-in-one','n8n automation']],tags:['n8n','Salon','Automation'],flow:['Booking','Reminder','Client','Report'],ic:IC.ads},
 {id:'voice',t:'Real Estate AI Voice Agent',k:'Voice agent for property businesses',sub:'Property enquiry calls',d:'When a buyer calls about a listing, the voice agent can capture which property they’re interested in and when they’d like to visit so that an agent can follow up with the details.',stats:[['60','nodes live']],tags:['Vapi','n8n','Airtable'],flow:['Call','Vapi','n8n','Airtable'],ic:IC.search}
];
var POSTS=[
 {t:'n8n or Make: which automation tool fits your business',c:'Automation',x:'How to choose between the two most popular workflow tools, and when to use neither.',v:0},
 {t:'How a dental practice can answer every patient inquiry in seconds',c:'Automation',x:'A look at what an AI front desk can handle and where a human should step in.',v:1},
 {t:'AI avatar videos for ads: what works and what does not',c:'AI Video',x:'Scripts, voices and formats that keep viewers watching instead of scrolling.',v:2},
 {t:'SEO, GEO and AEO: getting found in AI answers',c:'Search',x:'Why ranking on Google is no longer enough, and what to change on your site.',v:3},
 {t:'Your first 90 days of AI: a consultation roadmap',c:'Strategy',x:'A simple order of operations for adding AI to a business without breaking it.',v:4},
 {t:'Voice agents for real estate: from missed calls to booked viewings',c:'Automation',x:'How a voice agent, a workflow tool and a database work together.',v:5}
];
var INDUSTRIES=[
 {t:'Dental practices',p:'Answer every patient message, book appointments and send reminders without adding front-desk staff.',tags:['Patient inquiries','Booking','Reminders'],url:'https://floxny.com',lab:'Open floxny.com'},
 {t:'Salons',p:'Keep the calendar full with automatic booking, reminders and follow-ups for returning clients.',tags:['Online booking','Reminders','Client follow-up'],href:'/products/',lab:'See the Salon AI system'},
 {t:'Real estate',p:'Pick up every call, qualify the buyer and schedule the viewing while your agents are busy.',tags:['Voice agent','Lead qualifying','Viewings'],href:'/products/',lab:'See the voice agent'},
 {t:'E-commerce and sales',p:'Reply to customers in seconds on WhatsApp and Messenger and keep every lead in one CRM.',tags:['Auto-reply','CRM','Lead management'],url:'https://alaap-crm.vercel.app',lab:'Open Alaap CRM'},
 {t:'Agencies',p:'Deliver more client work with the same team through automation, AI video and ad creatives.',tags:['Automation','AI video','Ad creatives'],href:'/services/ai-automation/',lab:'See our services'}
];

var SVC_DETAIL={
 automation:{short:'AI Automation',label:'/ Core service',items:[
  {t:'Workflow automation with n8n',who:['Operations and admin teams','Agencies with repeated client work','Owners tired of manual follow-ups'],fmt:['A call to understand how you work today','Workflows built and tested with your real data','Handover, monitoring and fixes after launch'],d:'Your forms, CRM, email, WhatsApp and sheets start talking to each other. A new enquiry, order or message sets off the next step on its own, so nothing waits for someone to remember it.'},
  {t:'AI chatbots for WhatsApp, Messenger and web',who:['Clinics, salons and local services','Online shops and sales teams','Support teams that answer the same questions daily'],fmt:['Trained on your services, prices and FAQs','Clear rules for handing over to your team','Improved over time from real conversations'],d:'Customers get a helpful answer in seconds, even at midnight. The bot knows your services and prices, and passes the chat to your team the moment a person is needed.'},
  {t:'CRM automation',who:['Sales teams','Agencies and consultants','Businesses that lose leads after the first message'],fmt:['Leads captured from every channel','Automatic replies and follow-up messages','One simple pipeline to track every lead'],d:'Every new lead is saved, answered and followed up without anyone chasing. You see the whole pipeline in one place and know who to call next. It is the same approach we use in our own product, Alaap CRM.'}]},
 avatar:{short:'AI Avatar Video',label:'/ Video production',items:[
  {t:'AI avatar videos for ads',who:['Brands running paid social ads','Agencies making creatives for clients','Businesses without a studio or a presenter'],fmt:['Script and voice-over','Avatar presenter video','Versions sized for each platform'],d:'A presenter speaks straight to your customer and tells them why they should care, without a camera crew or an actor. We write the script, produce the video and send versions sized for your ad platforms.'},
  {t:'Product and service explainers',who:['Product and service businesses','Teams that explain the same thing again and again','Founders who need a clear intro video'],fmt:['Short explainer, 30 to 90 seconds','Captions and your branding','Revisions until it is clear'],d:'A short, clear video that explains what you sell and why it works, so you stop explaining the same thing again and again. Use it on your website, in outreach and in ads.'},
  {t:'Short videos for social media',who:['Businesses posting to Reels, Shorts and TikTok','Marketing teams that need volume','Agencies serving many clients'],fmt:['Monthly video packages','The same look across every post','Quick turnaround'],d:'A steady flow of short videos with a consistent look, so your social pages stay active without a heavy production process.'}]},
 ads:{short:'AI Commercial Ads',label:'/ Ad creatives',items:[
  {t:'AI-made image ad creatives',who:['E-commerce and local businesses','Performance marketers','Agencies needing many variants'],fmt:['Concept and visual direction','A full set of ad images','Sizes for each placement'],d:'Ad images generated with AI and finished by a designer, so every ad matches your brand. You get a full set, ready to upload.'},
  {t:'AI-made video ad creatives',who:['Brands testing new offers','Agencies with tight deadlines','Businesses with small ad budgets'],fmt:['Motion graphics and AI video','Several hooks as separate versions','Delivered in platform formats'],d:'Video ads built from AI visuals and motion, made much faster than normal production. Good for testing a new offer without a big budget.'},
  {t:'Creative variants for testing',who:['Teams running Meta, Google or TikTok ads','Marketers who want to learn what converts'],fmt:['Several hooks and visuals per offer','File names that keep your tests organised'],d:'We make several versions of each ad, with different hooks and visuals, so you can see what your audience responds to and keep the winners.'}]},
 search:{short:'AI-Era Search Visibility',label:'/ SEO, GEO and AEO',items:[
  {t:'SEO for Google search',who:['Local and service businesses','Online shops and content sites','Companies with an old or messy website'],fmt:['Technical and on-page audit','Fixes and a content plan','Search Console tracking'],d:'We fix what holds your site back in Google: technical problems, page structure, content and local listings. Then we track the results in Search Console so you can see what changed.'},
  {t:'GEO: being cited by AI assistants',who:['Businesses customers research before buying','Brands that want to appear in AI answers'],fmt:['A review of how AI tools describe you','Better, clearer business information'],d:'GEO makes your business easier for AI assistants to understand and recommend. We check how AI tools describe you today, then improve the clarity and trust of your information.'},
  {t:'AEO: clear answers for answer engines',who:['Service businesses with common customer questions','Sites with FAQs and guides'],fmt:['Question-led page structure','FAQ and schema markup'],d:'AEO shapes your pages around the questions customers ask, so search engines and AI tools can take a direct, correct answer from them.'}]},
 consult:{short:'360° Consultation',label:'/ First stage of AI adoption',items:[
  {t:'AI readiness audit',who:['Owners adding AI for the first time','Teams unsure where AI helps most'],fmt:['Team interviews and process review','Written findings you can share'],d:'We study how your business works, talk to your team and find where AI saves the most time and money. You get plain findings on what is worth doing first and what can wait.'},
  {t:'AI strategy and roadmap',who:['Management teams planning the next 90 days','Companies with many ideas and no plan'],fmt:['A prioritised roadmap','Tools, costs and owners for every step'],d:'A simple plan with priorities, tools, costs and owners for each step, so you can decide what to build, in what order, and what it should pay back.'},
  {t:'Team training and workshops',who:['Operations, marketing and support teams','Managers and department leads'],fmt:['Online or on-site sessions','Practical work on your own tasks'],d:'Hands-on sessions where your team learns to use AI on its own real tasks, so the change lasts after the workshop ends.'}]}
};

/* ================= RENDER ================= */
function renderAcc(root){
  root.innerHTML=SERVICES.map(function(s,i){
    return '<div class="acc-item'+(i===0?' open':'')+'"><button class="acc-btn" aria-expanded="'+(i===0)+'"><span class="ic">'+IC[s.id]+'</span>'+s.t+'<span class="pl"></span></button><div class="acc-body"><div><div class="acc-in"><p>'+s.d+'</p><ul class="ticks">'+s.b.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul></div></div></div></div>';
  }).join('');
  var items=$$('.acc-item',root);
  items.forEach(function(it){$('.acc-btn',it).addEventListener('click',function(){
    var open=it.classList.contains('open');
    items.forEach(function(o){o.classList.remove('open');$('.acc-btn',o).setAttribute('aria-expanded','false');});
    if(!open){it.classList.add('open');$('.acc-btn',it).setAttribute('aria-expanded','true');}
  });});
}
function flowSvg(nodes,seed){
  var W=420,H=170,n=nodes.length,gap=(W-60)/(n-1),pts=nodes.map(function(l,i){return {x:30+i*gap,y:(i%2?112:62),l:l};}),out='';
  for(var i=0;i<n-1;i++){out+='<path class="flowline" d="M'+pts[i].x+' '+pts[i].y+' C '+(pts[i].x+gap/2)+' '+pts[i].y+' '+(pts[i+1].x-gap/2)+' '+pts[i+1].y+' '+pts[i+1].x+' '+pts[i+1].y+'" style="animation-delay:'+(-i*.3)+'s"/>';}
  pts.forEach(function(p,i){out+='<g><rect x="'+(p.x-34)+'" y="'+(p.y-15)+'" width="68" height="30" rx="9" fill="'+(i===n-1?'#9B8AF0':'#110e1b')+'" stroke="#453486" stroke-width="1"/><text x="'+p.x+'" y="'+(p.y+4)+'" text-anchor="middle" font-size="10.5" font-weight="600" font-family="Manrope,sans-serif" fill="'+(i===n-1?'#0b071b':'#dad7e6')+'">'+p.l+'</text></g>';});
  return '<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'+out+'</svg>';
}
function productCard(p){
  var stats=p.stats?'<div class="stats">'+p.stats.map(function(s){return '<div><b>'+s[0]+'</b><span>'+s[1]+'</span></div>';}).join('')+'</div>':'';
  var act=p.url?'<a class="btn sm" href="'+p.url+'" target="_blank" rel="noopener">'+p.link+' <span class="dot">'+ARROW+'</span></a>':'<a class="btn ghost sm" href="/contact/">Request a demo <span class="dot"><svg viewBox="0 0 14 14" fill="none"><path d="M3 11L11 3M5 3h6v6" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span></a>';
  return '<article class="panel pcard"><div class="top"><span class="badge">Live</span><span class="tags">'+p.tags.map(function(t){return '<span>'+t+'</span>';}).join('')+'</span></div><div class="viz">'+flowSvg(p.flow)+'<small>Simplified flow</small></div><div><h3>'+p.t+'</h3></div><p class="k">'+p.k+'</p><p class="d">'+p.d+'</p>'+stats+'<div class="acts">'+act+'</div></article>';
}
function postCard(p,i){
  var ar='<svg viewBox="0 0 14 14" fill="none"><path d="M3 11L11 3M5 3h6v6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  return '<article class="panel post" data-c="'+p.c+'"><div class="pic"><canvas data-post="'+p.v+'" aria-hidden="true"></canvas><span class="bl-ph" aria-hidden="true"><img src="/assets/img/logo-agency.webp" alt="" width="130" height="40" loading="lazy"></span><span class="tag">'+p.c+'</span></div><div class="body"><h3 class="cs">Coming soon</h3><div class="foot"><span class="by-a"><img src="/assets/img/icon-agency.webp" alt="" width="24" height="24" loading="lazy"><span style="color:#8f8d98;font-weight:500;font-size:12.5px">Toribo Agency</span></span><a href="/contact/">Get notified '+ar+'</a></div></div></article>';
}

if($('#bHome'))$('#bHome').innerHTML=POSTS.map(function(p,i){
  var AR='<svg viewBox="0 0 14 14" fill="none"><path d="M3 11L11 3M5 3h6v6" stroke="#050408" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var card='<a class="bl-card" href="/blog/"><div class="top"><span>'+p.c+'</span><span class="go">'+AR+'</span></div><div><h3 class="cs">Coming soon</h3></div><div class="by"><span class="by-a"><img src="/assets/img/icon-agency.webp" alt="" width="24" height="24" loading="lazy">Toribo Agency</span></div></a>';
  var img='<a class="bl-img" href="/blog/" aria-label="Coming soon"><canvas data-post="'+p.v+'" aria-hidden="true"></canvas><span class="bl-ph" aria-hidden="true"><img src="/assets/img/logo-agency.webp" alt="" width="130" height="40" loading="lazy"></span></a>';
  return '<div class="bl-col" style="--i:'+i+'">'+(i%2?img+card:card+img)+'</div>';
}).join('');
(function(){var tr=$('#bHome'),pv=$('#blPrev'),nx=$('#blNext');if(!tr||!pv||!nx)return;
  function st(){pv.disabled=tr.scrollLeft<4;nx.disabled=tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-4;}
  function step(){var c=tr.querySelector('.bl-col');return c?c.getBoundingClientRect().width+16:360;}
  pv.addEventListener('click',function(){tr.scrollBy({left:-step(),behavior:reduce?'auto':'smooth'});});
  nx.addEventListener('click',function(){tr.scrollBy({left:step(),behavior:reduce?'auto':'smooth'});});
  tr.addEventListener('scroll',st,{passive:true});window.addEventListener('resize',st);setTimeout(st,60);})();
if($('#bAll'))$('#bAll').innerHTML=POSTS.map(function(p,i){return postCard(p,i);}).join('');
var SVMAP={automation:3,avatar:2,ads:4,search:1,consult:0};
if($('#fSvc'))$('#fSvc').innerHTML=SERVICES.map(function(s){return '<li><a href="'+U(s.slug)+'">'+s.t+'</a></li>';}).join('');

/* ================= SERVICE PAGES ================= */
var WIC=["<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"6\" cy=\"6\" r=\"2.5\"/><circle cx=\"18\" cy=\"12\" r=\"2.5\"/><circle cx=\"6\" cy=\"18\" r=\"2.5\"/><path d=\"M8.5 6h4a3 3 0 0 1 3 3v.5M8.5 18h4a3 3 0 0 0 3-3v-.5\"/></svg>", "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"6\" width=\"13\" height=\"12\" rx=\"2.5\"/><path d=\"M16 10.5l5-3v9l-5-3\"/></svg>", "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 10v4h3l8 4V6L6 10z\"/><path d=\"M17.5 9a4.2 4.2 0 0 1 0 6\"/></svg>", "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M20 20l-4.4-4.4\"/></svg>", "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M15.6 8.4l-2.1 5.1-5.1 2.1 2.1-5.1z\"/></svg>"];
var PIC=["<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M20 20l-4.4-4.4\"/></svg>", "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M15.6 8.4l-2.1 5.1-5.1 2.1 2.1-5.1z\"/></svg>", "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"6\" cy=\"6\" r=\"2.5\"/><circle cx=\"18\" cy=\"12\" r=\"2.5\"/><circle cx=\"6\" cy=\"18\" r=\"2.5\"/><path d=\"M8.5 6h4a3 3 0 0 1 3 3v.5M8.5 18h4a3 3 0 0 0 3-3v-.5\"/></svg>", "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M6.3 6.3a8 8 0 0 0 0 11.4M17.7 6.3a8 8 0 0 1 0 11.4\"/></svg>"];
var WGO="<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 17L17 7M8 7h9v9\"/></svg>";
var SVC_PAGE={
 automation:{hero:{eb:'Toribo Agency · AI Automation',h1:'Custom AI Automation Services for Your Business',lead:'Toribo Agency builds AI systems around the way your business runs. We can automate one time-consuming task or connect an entire process across teams. Your systems share information, routine work moves forward, and the right person steps in when a decision needs their judgement.',cta:'Discuss Your Project',sec:'See What We Build',secHref:'/products/'},ov:['Less manual work,','more time to grow'],lead:'We connect your forms, CRM, WhatsApp, Messenger, email and sheets with n8n, so repeated work runs without anyone touching it.',
  ovx:{side:'Start with one task or automate a whole process. We scope it to your business and price it to fit.',s:'Your tools, your team and AI, working together as one system.',d:'Most businesses lose hours every week to copying data, answering the same messages and chasing leads. We connect the tools you already use so this work happens by itself, and your team can focus on the decisions only a person can make.',b:['Workflows that move data between your tools on their own','AI chatbots and voice agents that answer customers around the clock','CRM automation that follows up every lead until they decide'],btn:'Talk about your project'},
  inside:{h:['Six ways','we automate'],p:'Pick the one that fits your problem, or combine a few. Each one has its own page with the details.'},
  inc:{h:['Three ways','we can help']},
  cta:{h:'Ready to save<br>your team time?',p:'Tell us what takes up most of your team\'s time. We will suggest a good first step, and you can add more whenever you are ready.',btn:'Book a free consultation'},
  steps:[['Discover','We learn how your work flows today and find the tasks that take up the most time.'],['Build','We build your automations with n8n and connect the tools you already use.'],['Test','We run everything with your real data first, so it works before your customers ever see it.'],['Launch and care','We go live, keep watching and fix anything that needs fixing. You are not left on your own.']],
  faq:[['Do I need to replace the tools I use now?','No. We connect the tools you already use, such as your forms, CRM, email, WhatsApp and sheets. Nobody on your team has to learn a new system.'],['We are not sure what to automate. Where do we start?','Tell us which task takes the most time in your week. We will suggest one small, useful first step, and you can add more later.'],['What happens when the chatbot cannot answer?','The conversation goes to a person on your team. We agree the hand-over rules with you before the chatbot goes live.'],['What is n8n?','n8n is a tool that links your apps together and runs steps automatically. We also add AI to it where it helps, for example to read a message and decide what should happen next.'],['Do you work with agencies as well as direct clients?','Yes. We work behind the scenes with agencies in the USA, Dubai, Turkey and Germany, and directly with businesses. If you run an agency, we can build the automation side for your clients.'],['Can I see a real example?','Yes. Floxny, Alaap CRM and our Real Estate AI Voice Agent are built on this kind of work. You can see them on the Products page.']]},
 avatar:{hero:{"eb": "Toribo Agency · AI Avatar Video", "h1": "AI Avatar Videos That Speak to Your Customers", "lead": "Toribo Agency makes AI avatar videos for ads, product explainers and social media. You get a clear presenter on screen without a studio, a camera crew or an actor. We write the script, prepare the voice-over and edit the final video, in the language your customers speak.", "cta": "Discuss Your Video", "sec": "See How It Works", "scroll": "how"},ov:["Video without", "a studio"],lead:"Toribo Agency makes AI avatar videos for ads, product explainers and social media. You get a clear presenter on screen without a studio, a camera crew or an actor. We write the script, prepare the voice-over and edit the final video, in the language your customers speak.",
  ovx:{"side": "One message, one presenter, ready for every platform. We handle the script, the voice and the editing.", "s": "A presenter on screen, without the cost and effort of a shoot.", "d": "Video is one of the best ways to explain what you sell, but a normal shoot needs a studio, a crew and a lot of time. With an AI avatar you get a clear, friendly presenter on screen, and we take care of everything from the script to the final edit.", "b": ["Script and voice-over written around one clear message", "Avatar presenter videos for ads and explainers", "Short edits sized for Reels, Shorts and TikTok"], "btn": "Talk about your video"},
  inc:{h:["Three kinds", "of video"]},
  cta:{"h": "Ready to put a face<br>on your message?", "p": "Tell us what you want to say and who needs to hear it. We will suggest a video that fits.", "btn": "Book a free consultation"},
  steps:[["Script", "We write a short script around one clear message for your audience."], ["Voice", "We prepare the voice-over in the language your customers speak."], ["Produce", "We create the avatar presenter video and edit it with captions and your branding."], ["Deliver", "You get versions sized for each platform, and we revise until it is clear."]],
  faq:[["Does anyone have to appear on camera?", "No. The AI avatar is the presenter, so you do not need a studio, a camera or an actor."], ["What do you need from me to start?", "A short brief: what you sell, who it is for and what you want people to do after watching. We take it from there."], ["Which platforms are the videos made for?", "Ads, product explainers and short videos for Reels, Shorts and TikTok. We size each video for the platform you will use."], ["Can the video be in my customers' language?", "We make videos in the language your customers speak. Tell us the language in your brief and we will confirm what is possible."], ["How long are the videos?", "Explainers are usually 30 to 90 seconds, and social videos are shorter. We agree the length with you before we start."]]},
 ads:{hero:{"eb": "Toribo Agency · AI Commercial Ads", "h1": "AI-Made Ads That Are Ready to Test", "lead": "Toribo Agency creates image and video ads with AI, then a designer finishes them so they look like your brand. You get a full set of creatives in the sizes your ad platforms need, plus several versions of each ad so you can find out what works.", "cta": "Discuss Your Ads", "sec": "See How It Works", "scroll": "how"},ov:["Ad creatives at", "AI speed"],lead:"Toribo Agency creates image and video ads with AI, then a designer finishes them so they look like your brand. You get a full set of creatives in the sizes your ad platforms need, plus several versions of each ad so you can find out what works.",
  ovx:{"side": "Fresh creatives keep ads working. We help you make more of them, faster.", "s": "More ads to test, made faster than a normal studio can.", "d": "Ads get tired quickly, and most teams cannot produce new ones fast enough. We use AI to build concepts, visuals and motion at speed, and a designer finishes every ad so it looks like your brand and not like a template.", "b": ["Image and video ad creatives", "Several versions of each ad for testing", "One consistent brand look across every ad"], "btn": "Talk about your ads"},
  inc:{h:["Three ways", "we create"]},
  cta:{"h": "Ready to test<br>more ads?", "p": "Tell us what you are selling and where you run ads. We will suggest what to create first.", "btn": "Book a free consultation"},
  steps:[["Concept", "We agree the offer, the audience and the look you want."], ["Create", "We generate visuals and motion with AI, and a designer finishes each one."], ["Vary", "We prepare several hooks and visuals for each offer, ready to test."], ["Deliver", "You get files in the right sizes, named clearly so your tests stay organised."]],
  faq:[["What do I receive?", "Sets of image ads and video ads in the sizes your ad platforms need, with several versions for testing."], ["Will the ads match my brand?", "Yes. We build one consistent look across every ad, and a designer finishes the AI output so it feels like your brand."], ["Can you make several versions of one ad?", "Yes. Several hooks and visuals per offer is a core part of this service, so you can learn what performs."], ["Which ad platforms are the sizes for?", "Meta (Facebook and Instagram), Google, TikTok and others. Tell us where you run ads and we prepare the right sizes."], ["What do you need from me?", "Your offer, your audience and any brand files such as your logo and colours. If you have ads that worked before, share them too."]]},
 search:{hero:{"eb": "Toribo Agency · AI-Era Search Visibility", "h1": "Get Found on Google and in AI Answers", "lead": "More and more people ask an AI assistant before they search. Toribo Agency combines SEO, GEO and AEO so your business can be found in Google results and recommended in AI answers. We fix what holds your site back and show you the results in plain numbers.", "cta": "Discuss Your Visibility", "sec": "See How It Works", "scroll": "how"},ov:["Found on Google", "and in AI answers"],lead:"More and more people ask an AI assistant before they search. Toribo Agency combines SEO, GEO and AEO so your business can be found in Google results and recommended in AI answers. We fix what holds your site back and show you the results in plain numbers.",
  ovx:{"side": "Three disciplines, one plan. We start with an audit and fix the biggest problems first.", "s": "Be the business people find, whether they search or ask.", "d": "Customers now find businesses in two places: Google search and AI assistants such as ChatGPT. SEO helps you rank, GEO helps AI tools understand and recommend you, and AEO shapes your pages so direct answers can be taken from them. We work on all three together.", "b": ["Technical and on-page SEO for Google", "GEO: help AI assistants understand and recommend you", "AEO: clear answers that search and AI tools can use"], "btn": "Talk about your visibility"},
  inc:{h:["Three ways", "we get you found"]},
  cta:{"h": "Ready to be<br>found online?", "p": "Tell us your website and what you sell. We will tell you where to start.", "btn": "Book a free consultation"},
  steps:[["Audit", "We review your site, your listings and how AI tools describe you today."], ["Fix", "We fix the technical and on-page problems that hold your site back."], ["Structure", "We shape your pages, FAQs and markup so direct answers can be taken from them."], ["Track", "We follow the results in Search Console and report what changed."]],
  faq:[["What are SEO, GEO and AEO?", "SEO helps you rank in Google. GEO (generative engine optimisation) helps AI assistants understand and recommend you. AEO (answer engine optimisation) shapes your pages so direct answers can be taken from them."], ["Is ranking on Google still enough?", "Not on its own. Many people now get answers from AI assistants, so we work on both."], ["Can you guarantee rankings?", "No one can honestly guarantee rankings or AI citations. We fix what is in your control and show you the data."], ["How soon will I see results?", "It depends on your site and your market. We cannot promise dates, but we track progress in Search Console and show you what is changing."], ["Do you work with businesses outside Bangladesh?", "Yes. We work with businesses in Bangladesh and abroad."]]},
 consult:{hero:{"eb": "Toribo Agency · 360° Business Consultation", "h1": "A Clear AI Plan for Your Whole Business", "lead": "Toribo Agency looks at how your business runs today and finds where AI can save the most time and money. You get a written roadmap with priorities, tools and costs, so you know what to do first. If you want, we also help you carry it out.", "cta": "Book Your Consultation", "sec": "See How It Works", "scroll": "how"},ov:["A clear roadmap", "for AI"],lead:"Toribo Agency looks at how your business runs today and finds where AI can save the most time and money. You get a written roadmap with priorities, tools and costs, so you know what to do first. If you want, we also help you carry it out.",
  ovx:{"side": "The first stage of AI adoption: know what to build before you spend on it.", "s": "Know where AI helps your business most, before you spend on it.", "d": "Many businesses want to use AI but do not know where to begin, so they try random tools and lose time. We look at your whole business, from sales and support to daily operations, and tell you plainly where AI pays off and where it does not.", "b": ["AI readiness review across your teams", "A prioritised roadmap with tools, costs and owners", "Team training and rollout support"], "btn": "Book your consultation"},
  inc:{h:["Three ways", "we guide you"]},
  cta:{"h": "Ready to plan<br>your AI journey?", "p": "Tell us about your business and what you want to improve. We will show you where AI can help first.", "btn": "Book a free consultation"},
  steps:[["Review", "We talk to your team and review how work happens today."], ["Prioritise", "We find where AI saves the most time and money and rank the options."], ["Roadmap", "You get a written plan with tools, costs and owners for each step."], ["Roll out", "We train your team and help you carry the plan out."]],
  faq:[["Who is this for?", "Owners adding AI for the first time, and management teams with many ideas and no plan."], ["What do I get at the end?", "Written findings and a prioritised roadmap with tools, costs and owners, so you can decide what to build and in what order."], ["Is this only for big companies?", "No. It works for small and growing businesses too. We scope the consultation to the size of your business."], ["How is it different from the AI Automation service?", "The consultation is the planning stage: it tells you what to build. AI Automation is the building stage. Many clients start with the consultation and then move on to the build."], ["Do you also build what you recommend?", "Yes. After the roadmap we can help you carry it out, from workflows to team training."]]}
};
var SUB_IC={
 voice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
 chatbot:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H10l-4 4v-4H4z"/><path d="M8 10h8"/></svg>',
 workflow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h9M4 17h9"/><circle cx="17" cy="7" r="3"/><circle cx="17" cy="17" r="3"/></svg>',
 crm:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h18l-7 8v6l-4-2v-4z"/></svg>',
 bpa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="6" height="5" rx="1.5"/><rect x="15" y="4" width="6" height="5" rx="1.5"/><rect x="9" y="15" width="6" height="5" rx="1.5"/><path d="M6 9v3h12V9M12 12v3"/></svg>',
 custom:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v4M15 3v4M6 7h12v4a6 6 0 0 1-12 0zM12 17v4"/></svg>'
};
var SUBS=[
 {id:'voice',slug:'ai-voice-agent',n:'01.1',t:'AI Voice Agent',s:'Answers your calls, books appointments and never keeps a customer waiting.',lead:'A voice agent picks up your calls, talks to the caller in natural language and passes the details into your systems. We build them with Vapi and n8n.',ov:['Never miss','a call again'],
  d:'The agent answers the phone, finds out what the caller needs, books the appointment or viewing and sends the details to your CRM or Airtable. When a person is needed, it hands the call over.',b:['Inbound call answering and qualifying','Appointment and viewing booking','Call details saved to your CRM or Airtable'],tags:['Vapi','n8n','Airtable','Calls'],viz:2,
  items:[{t:'Inbound call answering',who:['Real estate and property businesses','Clinics and service businesses that miss calls','Teams without a front desk'],fmt:['Call flow and script agreed with you','Agent built and tested on real calls','Hand-off to a person when needed'],d:'The agent answers every call, finds out what the caller needs and either helps them or passes the call to your team.'},
   {t:'Lead qualifying and booking',who:['Sales and property teams','Businesses that book viewings or appointments'],fmt:['Qualifying questions written for your business','Booking into your calendar','A summary of every call'],d:'The agent asks the right questions, filters serious callers from the rest and books the next step while your team is busy.'},
   {t:'Call data and follow-up',who:['Teams that lose details after a call','Managers who want a record of every call'],fmt:['Call summary for each call','Records saved to Airtable or your CRM','Follow-up message or task triggered'],d:'Every call ends up as a clean record in your system, with a follow-up started automatically.'}],
  steps:[['Plan','We agree the call flow, the questions and when a person takes over.'],['Build','We build the voice agent with Vapi and connect it to n8n and your data.'],['Test','We run test calls and fix what sounds wrong before launch.'],['Launch','We go live, review real calls and tune the agent.']],
  faq:[['Which tools do you use?','We build voice agents with Vapi and n8n, and store call data in Airtable or your CRM.'],['What if the agent cannot handle a call?','It hands the call to a person on your team. We agree the hand-off rules with you before launch.'],['Is there a real example?','Yes. Our Real Estate AI Voice Agent runs on Vapi, n8n and Airtable. You can see it on the Products page.']]},
 {id:'chatbot',slug:'ai-chatbot',n:'01.2',t:'AI Chatbot',s:'Replies to customers on WhatsApp, Messenger and your website, at any hour.',lead:'A chatbot answers your customers in seconds, at any hour, and passes the conversation to your team when a person is needed.',ov:['Instant replies,','around the clock'],
  d:'We train the chatbot on your services, prices and common questions, then connect it to the channels your customers already use. Your team steps in only when it matters.',b:['WhatsApp, Messenger and website chat','Trained on your services, prices and FAQs','Hand-off to a human when needed'],tags:['WhatsApp','Messenger','Website chat'],viz:3,
  items:[{t:'Customer support chatbot',who:['Support teams with repeated questions','Clinics, salons and local services','E-commerce shops'],fmt:['Chatbot trained on your content','Rules for when a person takes over','Tuning from real chats'],d:'The bot handles the questions you answer again and again, so your team can focus on the conversations that need a person.'},
   {t:'Sales and booking chatbot',who:['Businesses that take orders or bookings by message','Sales teams that lose leads after hours'],fmt:['Collects the customer details','Books or passes the lead to your team','Conversations saved to your CRM'],d:'The bot talks to new leads, collects what you need and moves them toward a booking or a sales call.'},
   {t:'Several channels, one setup',who:['Businesses on WhatsApp, Messenger and web at once'],fmt:['The same answers on every channel','One place to review conversations'],d:'Customers get consistent answers wherever they write to you, and you keep one view of what was asked.'}],
  steps:[['Gather','We collect your services, prices and the questions customers ask most.'],['Train','We build the chatbot on that content in your tone.'],['Connect','We connect it to WhatsApp, Messenger or your website and your CRM.'],['Tune','We read real chats after launch and improve the answers.']],
  faq:[['Which channels can the chatbot use?','WhatsApp, Messenger and your website chat. We set up the ones your customers use.'],['Can a person take over a chat?','Yes. We set rules for when the bot passes the conversation to your team.'],['Will it know my prices and services?','Yes. It is trained on the information you give us, and we update it when your offers change.']]},
 {id:'workflow',slug:'workflow-crm-automation',n:'01.3',t:'Workflow & CRM Automation',s:'Connects your tools so data moves on its own, with no copy and paste.',lead:'We connect the tools your team already uses so data moves by itself, and nobody copies and pastes between systems.',ov:['Your tools,','working together'],
  d:'Forms feed your CRM, the CRM updates your sheets and sends emails, and your team gets notified when something needs a decision. We build and test each workflow with your real data.',b:['Workflows built on n8n','Forms, CRM, email, sheets and WhatsApp connected','Monitoring and fixes after launch'],tags:['n8n','CRM','Google Sheets','Webhooks'],viz:0,
  items:[{t:'Tool-to-tool workflows',who:['Operations and admin teams','Agencies with repeated client work'],fmt:['Process map of what moves where','Workflow build and test with your data','Handover and documentation'],d:'We connect the tools you already use, so a new form entry, order or message triggers the next step on its own.'},
   {t:'CRM data sync and updates',who:['Teams with data in several places','Sales teams that update records by hand'],fmt:['Records created and updated automatically','Duplicates and gaps reduced','Sheets and reports kept current'],d:'Your CRM, sheets and inbox stay in step, so everyone works from the same up-to-date data.'},
   {t:'Alerts and reports',who:['Managers who want to see what is happening','Teams that miss urgent items'],fmt:['Notifications in the channel you use','Scheduled summaries and reports'],d:'The right person is told at the right time, and regular reports are prepared without anyone building them by hand.'}],
  steps:[['Map','We map how data and work move through your tools today.'],['Build','We build the n8n workflows that connect them.'],['Test','We run each workflow with your real data before it goes live.'],['Monitor','We watch it after launch and fix what needs fixing.']],
  faq:[['Do I have to change my tools?','No. We connect the ones you already use.'],['What if a workflow breaks?','We monitor it after launch and fix problems. We agree how that works with you when we scope the project.'],['Why n8n?','n8n links apps and AI models in one place and lets us build workflows that fit your business closely.']]},
 {id:'crm',slug:'crm-lead-automation',n:'01.4',t:'CRM & Lead Automation',s:'Catches every lead, replies fast and follows up until they decide.',lead:'Every new lead is captured, answered and followed up on its own, then tracked in a simple pipeline. It is the approach behind our own product, Alaap CRM.',ov:['No lead','left waiting'],
  d:'Leads arrive from your forms, ads, WhatsApp and Messenger. Each one gets a quick reply and a follow-up sequence, and lands in a pipeline your sales team can see.',b:['Lead capture from every channel','Auto-reply and follow-up sequences','One pipeline for your sales team'],tags:['Alaap CRM','Lead capture','Follow-up'],viz:4,
  items:[{t:'Lead capture from every channel',who:['Businesses running ads and forms','Teams on WhatsApp and Messenger'],fmt:['Forms, ads and chats connected','Every lead saved in one place'],d:'Leads from all your channels land in one list, with the details your team needs to act.'},
   {t:'Auto-reply and follow-up',who:['Sales teams','Agencies and consultants','Businesses that lose leads after the first message'],fmt:['Instant first reply','Follow-up sequences','Reminders for your team'],d:'New leads get a fast reply, and the follow-up continues without anyone remembering to send it.'},
   {t:'Pipeline and handover',who:['Sales managers','Founders who sell themselves'],fmt:['Simple pipeline stages','Hand-off to your team at the right moment'],d:'You can see where every lead stands, and your team takes over when a lead is ready to talk.'}],
  steps:[['Connect','We connect your lead sources: forms, ads, WhatsApp and Messenger.'],['Reply','We set up the instant replies and the follow-up sequences.'],['Organise','We build the pipeline and the hand-off to your team.'],['Review','We look at the results with you and adjust.']],
  faq:[['Do I need Alaap CRM?','Not necessarily. We can work with the CRM you use, or you can look at Alaap CRM, our own product.'],['Which channels can feed leads in?','Web forms, WhatsApp, Messenger and ad forms. We set up the ones you use.'],['Will the follow-up feel robotic?','We write the messages with you, in your tone, and keep a person in the loop where it matters.']]},
 {id:'bpa',slug:'business-process-automation',n:'01.5',t:'Business Process Automation',s:'Turns your repeated, step-by-step work into a flow that runs itself.',lead:'We map a process from start to finish, automate the repeated steps and keep people in the steps that need judgement.',ov:['Repeated work,','handled']  ,
  d:'Approvals, onboarding, booking, reminders and reporting often follow the same steps every time. We turn them into reliable automated processes that your team can trust.',b:['End-to-end process mapping','Approvals, onboarding, booking and reporting flows','People kept in the loop where needed'],tags:['Process map','Approvals','Reporting'],viz:1,
  items:[{t:'Process mapping',who:['Owners who feel the business is slow','Teams with undocumented routines'],fmt:['Interviews and process review','A written map of each process'],d:'We write down how the work really happens and mark which steps are worth automating first.'},
   {t:'Automated processes',who:['Operations teams','Clinics, salons and service businesses'],fmt:['Booking, reminder and approval flows','Built and tested with your data','Handover and monitoring'],d:'The repeated steps run on their own, and your team only touches the exceptions. Our Floxny dental system and Salon AI Operating System are built this way.'},
   {t:'Reporting and oversight',who:['Managers who want visibility'],fmt:['Reports prepared automatically','Alerts when something stalls'],d:'You see what is moving and what is stuck, without chasing people for updates.'}],
  steps:[['Map','We map the process and find where time is lost.'],['Design','We decide which steps to automate and which stay with people.'],['Build','We build and test the automated flow with your data.'],['Improve','We watch it run and refine it as your business changes.']],
  faq:[['Which processes are worth automating?','Usually the ones that repeat often, follow clear rules and take a lot of manual time. We find them together in the mapping step.'],['Will people lose control?','No. We keep people in the steps that need judgement and automate the rest.'],['Do you have examples?','Our Floxny dental system (18 n8n modules) and Salon AI Operating System are both process automation systems. See them on the Products page.']]},
 {id:'custom',slug:'custom-ai-integrations',n:'01.6',t:'Custom AI Integrations',s:'Brings AI into the tools and data you already have.',lead:'We connect AI models to the software you already use, so AI features work inside your own workflow instead of in a separate tab.',ov:['AI inside','your tools'],
  d:'We wire AI models such as OpenAI, Gemini and Claude into your workflows, apps and data through APIs and webhooks. The AI reads, sorts, summarises or drafts, and the result goes straight where it is needed.',b:['AI models connected to your tools','Custom API and webhook connections','AI steps inside your workflows'],tags:['OpenAI','Gemini','Claude','APIs'],viz:0,
  items:[{t:'AI steps inside workflows',who:['Teams that sort, read or write a lot of text','Operations and support teams'],fmt:['AI used to classify, summarise, extract or draft','Built into an n8n workflow','Tested on your real examples'],d:'The AI handles a defined step, such as reading an email or drafting a reply, and the workflow carries the result forward.'},
   {t:'API and webhook connections',who:['Businesses with custom or less common software','Teams that need a tool connected that has no ready integration'],fmt:['Custom connection between systems','Secure handling of keys and data'],d:'When two systems do not talk to each other out of the box, we build the connection.'},
   {t:'AI that knows your business',who:['Businesses with documents, FAQs and policies','Teams that answer the same questions often'],fmt:['Your content prepared for the AI','Answers grounded in your information'],d:'We give the AI your own information so its answers reflect your business, not generic guesses.'}],
  steps:[['Scope','We agree what the AI should do and where it fits in your workflow.'],['Connect','We connect the AI model to your tools and data.'],['Test','We test on your real examples and adjust the instructions.'],['Launch','We go live and keep an eye on quality.']],
  faq:[['Which AI models do you work with?','We work with models such as OpenAI, Gemini and Claude, and choose what fits the task.'],['Is my data safe?','We handle keys and data with care and agree with you what the AI is allowed to see. Tell us your requirements at the start.'],['Can you integrate software with no ready connector?','Often yes, through its API or webhooks. We check this in the scoping step.']]}
];
var SUB_PAGE={"voice": {"hero": {"h1": "AI Voice Agents That Answer Every Call", "lead": "Toribo Agency builds AI voice agents that pick up your phone, talk to callers in natural language and book the next step. The details go straight into your CRM or Airtable, and a person on your team takes over when a call needs one.", "cta": "Discuss Your Voice Agent", "sec": "See How It Works", "scroll": "how"}, "ov": ["Never miss", "a call again"], "lead": "Toribo Agency builds AI voice agents that pick up your phone, talk to callers in natural language and book the next step.", "ovx": {"side": "Built with Vapi and n8n, and tested on real calls before it answers yours.", "s": "A phone line that does not go unanswered.", "d": "A missed call is often a missed customer. A voice agent answers the call, asks the right questions, books the appointment or viewing and saves what was said. If a caller needs a person, the agent hands the call over.", "b": ["Answers inbound calls and qualifies the caller", "Books appointments and viewings", "Saves every call to your CRM or Airtable"], "btn": "Talk about your voice agent"}, "inc": {"h": ["Three things", "your agent does"]}, "items": [{"t": "Answers your calls", "d": "The agent picks up, finds out what the caller wants and either helps them or passes the call to your team.", "who": ["Real estate and property businesses", "Clinics and service businesses that miss calls", "Teams without a front desk"], "fmt": ["A call flow and script agreed with you", "An agent built and tested on real calls", "Hand-over to a person when needed"]}, {"t": "Qualifies and books", "d": "The agent asks the right questions, separates serious callers from the rest and books the next step while your team is busy.", "who": ["Sales and property teams", "Businesses that book viewings or appointments"], "fmt": ["Qualifying questions written for your business", "Booking into your calendar", "A short summary of every call"]}, {"t": "Records every call", "d": "Each call ends as a clean record in your system, with a follow-up started automatically, so no detail is lost.", "who": ["Teams that lose details after a call", "Managers who want a record of every call"], "fmt": ["A summary for each call", "Records saved to Airtable or your CRM", "A follow-up message or task triggered"]}], "steps": [["Plan", "We agree what the agent should say, what it should ask and when a person takes over."], ["Build", "We build the voice agent with Vapi and connect it to n8n and your data."], ["Test", "We make test calls and fix anything that sounds wrong before launch."], ["Launch and tune", "We go live, listen to real calls and keep improving the agent."]], "faq": [["Which tools do you use?", "We build voice agents with Vapi and n8n, and store call data in Airtable or your CRM."], ["What if the agent cannot handle a call?", "It hands the call to a person on your team. We agree the hand-over rules with you before launch."], ["Can it book into my calendar?", "Yes. We set up booking for appointments or viewings, and the details are saved with the call record."], ["Can I decide how the agent speaks?", "Yes. We write the script and tone with you and test it on calls. Tell us the language you need and we will confirm what is possible."], ["Is there a real example?", "Yes. Our Real Estate AI Voice Agent runs on Vapi, n8n and Airtable. You can see it on the Products page."]], "cta": {"h": "Ready to stop<br>missing calls?", "p": "Tell us what kind of calls you get and what callers usually want. We will suggest how an agent could handle them.", "btn": "Book a free consultation"}}, "chatbot": {"hero": {"h1": "AI Chatbots That Reply to Every Customer", "lead": "Toribo Agency builds chatbots for WhatsApp, Messenger and your website. They answer questions about your services and prices, collect customer details and pass the chat to your team when a person is needed.", "cta": "Discuss Your Chatbot", "sec": "See How It Works", "scroll": "how"}, "ov": ["Customers answered,", "not left waiting"], "lead": "Toribo Agency builds chatbots for WhatsApp, Messenger and your website.", "ovx": {"side": "Trained on your own services, prices and questions, and written in your tone.", "s": "Your customers get an answer while they are still interested.", "d": "Customers write to you at all hours, and a slow reply can lose the sale. A chatbot answers the common questions straight away, takes the details of new leads and calls in your team only for the conversations that need a person.", "b": ["Works on WhatsApp, Messenger and website chat", "Trained on your services, prices and FAQs", "Hands the chat to a person when needed"], "btn": "Talk about your chatbot"}, "inc": {"h": ["Three ways", "a chatbot helps"]}, "items": [{"t": "Answers common questions", "d": "The bot handles the questions you answer again and again, so your team can focus on the conversations that need a person.", "who": ["Support teams with repeated questions", "Clinics, salons and local services", "Online shops"], "fmt": ["A chatbot trained on your content", "Rules for when a person takes over", "Improvements based on real chats"]}, {"t": "Takes leads and bookings", "d": "The bot talks to new leads, collects what you need and moves them toward a booking or a sales call.", "who": ["Businesses that take orders or bookings by message", "Sales teams that lose leads after hours"], "fmt": ["Customer details collected for you", "Booking, or a hand-off to your team", "Conversations saved to your CRM"]}, {"t": "Same answers everywhere", "d": "Customers get consistent answers wherever they write to you, and you keep one view of what was asked.", "who": ["Businesses on WhatsApp, Messenger and the web at once"], "fmt": ["The same answers on every channel", "One place to review conversations"]}], "steps": [["Gather", "We collect your services, prices and the questions customers ask most."], ["Train", "We build the chatbot on that content, in your tone."], ["Connect", "We connect it to WhatsApp, Messenger or your website, and to your CRM."], ["Tune", "We read real chats after launch and improve the answers."]], "faq": [["Which channels can the chatbot use?", "WhatsApp, Messenger and your website chat. We set up the ones your customers use."], ["Can a person take over a chat?", "Yes. We set rules for when the bot passes the conversation to your team."], ["Will it know my prices and services?", "Yes. It is trained on the information you give us, and we update it when your offers change."], ["Will it sound like my business?", "We write the answers in your tone and review them with you before launch."], ["Can it save leads to my CRM?", "Yes. We can send new leads and their details to your CRM or a sheet, so your team can follow up."]], "cta": {"h": "Ready to answer<br>every message?", "p": "Tell us where your customers write to you and what they ask most. We will suggest a chatbot that fits.", "btn": "Book a free consultation"}}, "workflow": {"hero": {"h1": "Workflow Automation That Connects Your Tools", "lead": "Toribo Agency connects the tools your team already uses, such as forms, CRM, email, sheets and WhatsApp, with n8n. Data moves on its own, so nobody has to copy and paste between systems.", "cta": "Discuss Your Workflow", "sec": "See How It Works", "scroll": "how"}, "ov": ["Your tools,", "working together"], "lead": "Toribo Agency connects the tools your team already uses with n8n.", "ovx": {"side": "We start with one workflow and test it on your real data before it goes live.", "s": "Stop copying data from one place to another.", "d": "When a form is filled in, someone often copies it into a sheet, then into the CRM, then writes an email. We turn that chain into one workflow that runs by itself, and your team is only called in when a decision is needed.", "b": ["Workflows built on n8n", "Forms, CRM, email, sheets and WhatsApp connected", "Monitoring and fixes after launch"], "btn": "Talk about your workflow"}, "inc": {"h": ["Three kinds", "of workflow"]}, "items": [{"t": "Tool-to-tool workflows", "d": "A new form entry, order or message triggers the next step on its own, across the tools you already use.", "who": ["Operations and admin teams", "Agencies with repeated client work"], "fmt": ["A map of what moves where", "Workflows built and tested with your data", "Handover and documentation"]}, {"t": "Data that stays in sync", "d": "Your CRM, sheets and inbox stay in step, so everyone works from the same up-to-date information.", "who": ["Teams with data in several places", "Sales teams that update records by hand"], "fmt": ["Records created and updated automatically", "Fewer duplicates and gaps", "Sheets and reports kept current"]}, {"t": "Alerts and reports", "d": "The right person is told at the right time, and regular reports are prepared without anyone building them by hand.", "who": ["Managers who want to see what is happening", "Teams that miss urgent items"], "fmt": ["Notifications in the channel you use", "Scheduled summaries and reports"]}], "steps": [["Map", "We map how data and work move through your tools today."], ["Build", "We build the n8n workflows that connect them."], ["Test", "We run each workflow on your real data before it goes live."], ["Monitor", "We watch it after launch and fix what needs fixing."]], "faq": [["Do I have to change my tools?", "No. We connect the ones you already use."], ["Which tools can you connect?", "Most tools that have an API or a webhook, such as forms, CRMs, email, Google Sheets and WhatsApp. If you use something less common, tell us and we will check."], ["What if a workflow breaks?", "We monitor it after launch and fix problems. We agree how that works with you when we scope the project."], ["Why n8n?", "n8n links apps and AI models in one place and lets us build workflows that fit your business closely."], ["How long does a workflow take to build?", "It depends on how many tools and steps are involved. We give you an estimate when we scope it."]], "cta": {"h": "Ready to stop<br>copy and paste?", "p": "Tell us which two tools you wish talked to each other. We will suggest a first workflow.", "btn": "Book a free consultation"}}, "crm": {"hero": {"h1": "CRM and Lead Automation That Follows Up for You", "lead": "Toribo Agency captures every lead from your forms, ads, WhatsApp and Messenger, replies quickly and keeps following up until they decide. Everything lands in one simple pipeline your sales team can see. It is the approach behind our own product, Alaap CRM.", "cta": "Discuss Your Leads", "sec": "See How It Works", "scroll": "how"}, "ov": ["No lead", "left waiting"], "lead": "Toribo Agency captures every lead, replies quickly and keeps following up until they decide.", "ovx": {"side": "Use the CRM you have now, or look at Alaap CRM, our own product.", "s": "Every lead gets a reply, and none gets forgotten.", "d": "Leads go cold when the first reply is slow or a follow-up is forgotten. We connect your lead sources, send a quick first reply, run the follow-up for you and show your team where each lead stands.", "b": ["Lead capture from every channel", "Auto-reply and follow-up sequences", "One pipeline for your sales team"], "btn": "Talk about your leads"}, "inc": {"h": ["Three ways", "we handle leads"]}, "items": [{"t": "Catches every lead", "d": "Leads from all your channels land in one list, with the details your team needs to act.", "who": ["Businesses running ads and forms", "Teams on WhatsApp and Messenger"], "fmt": ["Forms, ads and chats connected", "Every lead saved in one place"]}, {"t": "Replies and follows up", "d": "New leads get a fast reply, and the follow-up continues without anyone having to remember it.", "who": ["Sales teams", "Agencies and consultants", "Businesses that lose leads after the first message"], "fmt": ["An instant first reply", "Follow-up sequences", "Reminders for your team"]}, {"t": "Shows where each lead stands", "d": "You can see every lead in a simple pipeline, and your team takes over when a lead is ready to talk.", "who": ["Sales managers", "Founders who sell themselves"], "fmt": ["Simple pipeline stages", "A hand-off to your team at the right moment"]}], "steps": [["Connect", "We connect your lead sources: forms, ads, WhatsApp and Messenger."], ["Reply", "We set up the instant replies and the follow-up sequences."], ["Organise", "We build the pipeline and the hand-off to your team."], ["Review", "We look at the results with you and adjust."]], "faq": [["Do I need Alaap CRM?", "Not necessarily. We can work with the CRM you use, or you can look at Alaap CRM, our own product."], ["Which channels can feed leads in?", "Web forms, WhatsApp, Messenger and ad forms. We set up the ones you use."], ["How fast is the first reply?", "The first reply is sent automatically as soon as a lead comes in. We write the message and set the timing with you."], ["Will the follow-up feel robotic?", "We write the messages with you, in your tone, and keep a person in the loop where it matters."], ["Can I see where every lead stands?", "Yes. Every lead sits in a simple pipeline, so you and your team can see its stage at a glance."]], "cta": {"h": "Ready to follow up<br>on every lead?", "p": "Tell us where your leads come from today. We will show you how to catch and follow up on all of them.", "btn": "Book a free consultation"}}, "bpa": {"hero": {"h1": "Business Process Automation for Repeated Work", "lead": "Toribo Agency maps a process from start to finish, automates the repeated steps and keeps people in the steps that need judgement. Approvals, onboarding, bookings, reminders and reports can run on their own, and your team handles only the exceptions.", "cta": "Discuss Your Process", "sec": "See How It Works", "scroll": "how"}, "ov": ["Repeated work,", "handled"], "lead": "Toribo Agency maps a process from start to finish and automates the repeated steps.", "ovx": {"side": "We find the best process to automate first, then build it step by step.", "s": "Turn the steps you repeat every day into a flow that runs itself.", "d": "Many tasks follow the same steps every time: an approval, a booking, a reminder, a report. We write the process down, automate the steps that follow clear rules and keep your people where judgement matters. Our Floxny dental system and Salon AI Operating System are built this way.", "b": ["End-to-end process mapping", "Approvals, onboarding, booking and reporting flows", "People kept in the loop where needed"], "btn": "Talk about your process"}, "inc": {"h": ["Three parts", "of the work"]}, "items": [{"t": "Process mapping", "d": "We write down how the work really happens and mark which steps are worth automating first.", "who": ["Owners who feel the business is slow", "Teams with undocumented routines"], "fmt": ["Interviews and a process review", "A written map of each process"]}, {"t": "Automated processes", "d": "The repeated steps run on their own, and your team only touches the exceptions.", "who": ["Operations teams", "Clinics, salons and service businesses"], "fmt": ["Booking, reminder and approval flows", "Built and tested with your data", "Handover and monitoring"]}, {"t": "Reporting and oversight", "d": "You see what is moving and what is stuck, without chasing people for updates.", "who": ["Managers who want visibility"], "fmt": ["Reports prepared automatically", "Alerts when something stalls"]}], "steps": [["Map", "We map the process and find where time is lost."], ["Design", "We decide which steps to automate and which stay with people."], ["Build", "We build and test the automated flow with your data."], ["Improve", "We watch it run and refine it as your business changes."]], "faq": [["Which processes are worth automating?", "Usually the ones that repeat often, follow clear rules and take a lot of manual time. We find them together in the mapping step."], ["Will people lose control?", "No. We keep people in the steps that need judgement and automate the rest."], ["We have no written process. Can you still help?", "Yes. Mapping is the first step. We talk to your team and write down how the work really happens."], ["How is this different from workflow automation?", "Workflow automation connects your tools. Process automation looks at a whole process from start to finish and decides what to automate and what stays with people."], ["Do you have examples?", "Our Floxny dental system (18 n8n modules) and Salon AI Operating System are both process automation systems. See them on the Products page."]], "cta": {"h": "Ready to free up<br>your team?", "p": "Tell us which process your team repeats the most. We will suggest where to start.", "btn": "Book a free consultation"}}, "custom": {"hero": {"h1": "Custom AI Integrations Built Around Your Tools", "lead": "Toribo Agency connects AI models such as OpenAI, Gemini and Claude to the software you already use. The AI reads, sorts, summarises or drafts inside your own workflow, and the result goes straight where it is needed.", "cta": "Discuss Your Integration", "sec": "See How It Works", "scroll": "how"}, "ov": ["AI inside", "your tools"], "lead": "Toribo Agency connects AI models such as OpenAI, Gemini and Claude to the software you already use.", "ovx": {"side": "Tell us the task and the tools. We check what is possible and where AI fits best.", "s": "AI that works inside your workflow, not in a separate tab.", "d": "We wire AI models into your workflows, apps and data through APIs and webhooks. The AI handles a clear step, such as reading an email or drafting a reply, and the result moves on to where it is needed.", "b": ["AI models connected to your tools", "Custom API and webhook connections", "AI steps inside your workflows"], "btn": "Talk about your integration"}, "inc": {"h": ["Three ways", "we add AI"]}, "items": [{"t": "AI steps inside workflows", "d": "The AI handles a defined step, such as reading an email or drafting a reply, and the workflow carries the result forward.", "who": ["Teams that sort, read or write a lot of text", "Operations and support teams"], "fmt": ["AI used to classify, summarise, extract or draft", "Built into an n8n workflow", "Tested on your real examples"]}, {"t": "API and webhook connections", "d": "When two systems do not talk to each other out of the box, we build the connection.", "who": ["Businesses with custom or less common software", "Teams that need a tool connected that has no ready integration"], "fmt": ["A custom connection between systems", "Careful handling of keys and data"]}, {"t": "AI that knows your business", "d": "We give the AI your own information, so its answers reflect your business and not generic guesses.", "who": ["Businesses with documents, FAQs and policies", "Teams that answer the same questions often"], "fmt": ["Your content prepared for the AI", "Answers grounded in your information"]}], "steps": [["Scope", "We agree what the AI should do and where it fits in your workflow."], ["Connect", "We connect the AI model to your tools and data."], ["Test", "We test on your real examples and adjust the instructions."], ["Launch", "We go live and keep an eye on quality."]], "faq": [["Which AI models do you work with?", "We work with models such as OpenAI, Gemini and Claude, and choose what fits the task."], ["Is my data safe?", "We handle keys and data with care and agree with you what the AI is allowed to see. Tell us your requirements at the start."], ["Can the AI make mistakes?", "Yes, AI can get things wrong. We test it on your real examples and keep a person in the steps that matter. We agree this with you."], ["Can you integrate software with no ready connector?", "Often yes, through its API or webhooks. We check this in the scoping step."], ["Do I need to know which AI model to use?", "No. Tell us the task and we suggest the model and the setup that fit it."]], "cta": {"h": "Ready to bring<br>AI into your tools?", "p": "Tell us the task you want AI to help with and the software you use. We will tell you what is possible.", "btn": "Book a free consultation"}}};
(function(){
  function li(a){return a.map(function(x){return '<li>'+x+'</li>';}).join('');}
  var ALL=[];
  SERVICES.forEach(function(sv){var P=SVC_PAGE[sv.id],D=SVC_DETAIL[sv.id];ALL.push({id:sv.id,slug:sv.slug,n:sv.n,t:sv.t,s:sv.s,d:sv.d,b:sv.b,tags:sv.tags,lead:P.lead,hero:P.hero,ovx:P.ovx,inside:P.inside,inc:P.inc,cta:P.cta,ov:P.ov,items:D.items,steps:P.steps,faq:P.faq,viz:SVMAP[sv.id],icon:IC[sv.id],top:true});});
  SUBS.forEach(function(u){var Q=SUB_PAGE[u.id]||{};ALL.push({id:u.id,slug:u.slug,n:u.n,t:u.t,s:u.s,d:u.d,b:u.b,tags:u.tags,lead:Q.lead||u.lead,hero:Q.hero,ovx:Q.ovx,inc:Q.inc,cta:Q.cta,ov:Q.ov||u.ov,items:Q.items||u.items,steps:Q.steps||u.steps,faq:Q.faq||u.faq,viz:u.viz,icon:SUB_IC[u.id],sub:true});});
  function tile(o,j,cta){return '<a class="panel wtile'+(cta?' wcta':'')+'" href="'+U(o.slug)+'"><span class="wic">'+o.wic+'</span><b class="wn">'+o.n+'</b><h3>'+o.t+'</h3><p>'+o.s+'</p><span class="wgo">'+WGO+'</span></a>';}
  var html=[].map(function(c){
    var H=c.hero||{},X=c.ovx||{},IN=c.inside||{},IC_=c.inc||{},CT=c.cta||{};
    var eyebrow=H.eb||(c.sub?'<a href="/services/ai-automation/" class="eb-l">AI Automation</a> / '+c.t:'Service '+c.n);
    var back=H.scroll?'<a class="more-l" href="#" data-scrollto="'+H.scroll+'">'+H.sec+' &darr;</a>':H.sec?'<a class="more-l" href="'+H.secHref+'">'+H.sec+' &rarr;</a>':(c.sub?'<a class="more-l" href="/services/ai-automation/">&larr; AI Automation</a>':'<a class="more-l" href="/">&larr; Back home</a>');
    var hero='<div class="stage"><section class="hero sub svc" data-hero><canvas class="gridc" aria-hidden="true"></canvas><canvas class="obj" id="obj-'+c.slug+'" aria-hidden="true"></canvas><div class="fallback" aria-hidden="true"></div><div class="sub-in rs"><p class="eyebrow">'+eyebrow+'</p><h1'+(H.h1?' class="long"':'')+'>'+(H.h1||c.t)+'</h1><p class="sd">'+(H.lead||c.lead)+'</p><div class="cta-row2">'+btn('/contact/',H.cta||'Free consultation')+back+'</div></div></section></div>';
    var over='<section class="sec" style="padding-top:60px"><div class="wrap"><div class="sec-head"><div><span class="eb"><i></i>Overview</span><h2>'+c.ov[0]+'<br><span class="dim">'+c.ov[1]+'</span></h2></div><p class="dim" style="max-width:380px;font-size:15px">'+(X.side||'Scoped to your business and priced to fit. Start with one part, or combine them.')+'</p></div><article class="panel sshow"><div class="ss-t"><div class="ss-head"><span class="ss-n">'+c.n+'</span><span class="ss-ic">'+c.icon+'</span></div><p class="s">'+(X.s||c.s)+'</p><p class="d">'+(X.d||c.d)+'</p><ul class="ticks">'+li(X.b||c.b)+'</ul><div class="acts">'+btn('/contact/',X.btn||'Discuss this','sm')+'</div></div><div class="ss-v"><canvas class="wf" data-wf="'+c.id+'" aria-hidden="true"></canvas><div class="tags">'+c.tags.map(function(t){return '<span>'+t+'</span>';}).join('')+'</div></div></article></div></section>';
    var inside='';
    if(c.id==='automation'){inside='<section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-head"><div><span class="eb"><i></i>Inside AI Automation</span><h2>'+((IN.h||['Six ways','we automate'])[0])+'<br><span class="dim">'+((IN.h||['Six ways','we automate'])[1])+'</span></h2></div><p class="dim" style="max-width:380px;font-size:15px">'+(IN.p||'Each one has its own page. Pick the one that matches your problem, or combine several.')+'</p></div><div class="wdo">'+SUBS.map(function(u){return tile({slug:u.slug,wic:SUB_IC[u.id],n:u.n,t:u.t,s:u.s});}).join('')+'</div></div></section>';}
    var pk='<section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-head"><div><span class="eb"><i></i>What is included</span><h2>'+((IC_.h||['Three ways','we help'])[0])+'<br><span class="dim">'+((IC_.h||['Three ways','we help'])[1])+'</span></h2></div></div><div class="pkgs">'+c.items.map(function(it,k){return '<article class="panel pkg"><span class="wic">'+PIC[k]+'</span><b>0'+(k+1)+'</b><h3>'+it.t+'</h3><p>'+it.d+'</p><div class="pk-in"><div><h5>Who it is for</h5><ul class="ticks">'+li(it.who)+'</ul></div><div><h5>What you get</h5><ul class="ticks">'+li(it.fmt)+'</ul></div></div></article>';}).join('')+'</div></div></section>';
    var proc='<section class="sec" data-sec="how" style="padding-top:0"><div class="wrap"><div class="sec-head"><div><span class="eb"><i></i>How it works</span><h2>Four steps,<br>no surprises</h2></div></div><div class="process">'+c.steps.map(function(st,k){return '<div class="panel pstep"><span class="wic">'+PIC[k]+'</span><b>0'+(k+1)+'</b><div><h3>'+st[0]+'</h3><p>'+st[1]+'</p></div></div>';}).join('')+'</div></div></section>';
    var faq='<section class="sec" style="padding-top:0"><div class="wrap"><div class="faq"><div class="faq-l"><span class="eb"><i></i>FAQ</span><h2 style="margin-top:16px">Good to <span class="dim">know</span></h2><p>Cannot find your answer? Send us a message and we will help.</p>'+btn('/contact/','Ask us')+'</div><div>'+c.faq.map(function(q,k){return '<div class="faq-i'+(k===0?' open':'')+'"><button class="faq-q" type="button" aria-expanded="'+(k===0)+'"><span>'+q[0]+'</span><i class="pl"></i></button><div class="faq-a"><div><p>'+q[1]+'</p></div></div></div>';}).join('')+'</div></div></div></section>';
    var rel;
    if(c.sub){
      var sib=SUBS.filter(function(u){return u.id!==c.id;}).map(function(u){return tile({slug:u.slug,wic:SUB_IC[u.id],n:u.n,t:u.t,s:u.s});}).join('');
      var par=tile({slug:'ai-automation',wic:WIC[0],n:'01',t:'All of AI Automation',s:'See the full service and every way we automate.'},0,true);
      rel='<section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-head"><div><span class="eb"><i></i>More in AI Automation</span><h2>Keep<br><span class="dim">exploring</span></h2></div></div><div class="wdo">'+sib+par+'</div></div></section>';
    }else{
      var others=SERVICES.filter(function(x){return x.id!==c.id;});
      rel='<section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-head"><div><span class="eb"><i></i>Keep exploring</span><h2>Our other<br><span class="dim">services</span></h2></div></div><div class="wdo rel">'+others.map(function(o){var j=SERVICES.indexOf(o);return tile({slug:o.slug,wic:WIC[j],n:o.n,t:o.t,s:o.s});}).join('')+'</div></div></section>';
    }
    var cta='<section class="sec" style="padding-top:0"><div class="wrap"><div class="grainbox" style="min-height:320px;display:flex;align-items:center"><canvas class="grain" data-v="t" aria-hidden="true"></canvas><div class="tilewrap" aria-hidden="true" id="chips-'+c.slug+'"></div><div class="band-in"><h2>'+(CT.h||('Let us talk about<br>'+c.t))+'</h2><p style="margin-bottom:24px;color:#c6c3d1">'+(CT.p||'Tell us what your business does today and we will suggest where to start.')+'</p>'+btn('/contact/',CT.btn||'Free consultation')+'</div></div></div></section>';
    return '<div class="page svcpage" id="p-'+c.slug+'">'+hero+over+inside+pk+proc+faq+rel+cta+'</div>';
  }).join('');

})();
/* ================= SERVICE OVERVIEW: workflow animation ================= */
(function(){
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IP={
   bolt:'M13 2L5 13h6l-1 9 9-12h-6z',
   spark:'M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z',
   chat:'M4 5h16v11H10l-5 4v-4H4z',
   db:'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6',
   mail:'M3 5h18v14H3zM3 7l9 6 9-6',
   phone:'M6 3h4l2 5-2.5 1.5a11 11 0 005 5L16 12l5 2v4a2 2 0 01-2 2A16 16 0 014 5a2 2 0 012-2z',
   cal:'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',
   bell:'M6 16v-5a6 6 0 0112 0v5l2 2H4zM10 21h4',
   play:'M8 5v14l11-7z',
   image:'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6',
   search:'M10.5 4a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM15.5 15.5L21 21',
   chart:'M4 20V10M10 20V4M16 20v-8M22 20H2',
   user:'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',
   doc:'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5',
   globe:'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
   mic:'M12 3a3 3 0 00-3 3v6a3 3 0 006 0V6a3 3 0 00-3-3zM5 11a7 7 0 0014 0M12 18v3',
   gear:'M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M5 19l2-2',
   send:'M22 2L11 13M22 2l-7 20-4-9-9-4z',
   check:'M5 12.5l4.5 4.5L19 7.5',
   list:'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
   filter:'M3 5h18l-7 8v6l-4-2v-4z'
  };
  var PC={};function P(k){return PC[k]||(PC[k]=new Path2D(IP[k]));}
  /* flow per page: [icon,title] for Trigger, Step, two Actions, Result */
  var F={
   automation:[['chat','New enquiry'],['spark','AI reads it'],['db','Saved to CRM'],['bell','Team alerted'],['send','Lead handled']],
   avatar:[['doc','Your brief'],['spark','Script written'],['mic','Voice-over'],['play','Avatar video'],['check','Video ready']],
   ads:[['doc','Your offer'],['spark','AI concepts'],['image','Image ads'],['play','Video ads'],['check','Ads ready']],
   search:[['globe','Your website'],['search','Audit'],['chart','Google SEO'],['spark','AI answers'],['check','Found online']],
   consult:[['user','Your business'],['spark','AI review'],['list','Priorities'],['doc','Roadmap'],['check','Clear plan']],
   voice:[['phone','Incoming call'],['mic','Agent answers'],['cal','Booking made'],['db','Saved to CRM'],['check','Call handled']],
   chatbot:[['chat','Customer message'],['spark','Bot replies'],['user','Details taken'],['bell','Team alerted'],['check','Reply sent']],
   workflow:[['doc','New form entry'],['gear','n8n workflow'],['db','CRM updated'],['mail','Email sent'],['check','Data synced']],
   crm:[['user','New lead'],['send','Instant reply'],['mail','Follow-up'],['filter','Pipeline updated'],['check','Lead handled']],
   bpa:[['doc','Request made'],['filter','Rules checked'],['check','Approval'],['bell','Reminder sent'],['check','Process done']],
   custom:[['mail','Incoming email'],['spark','AI reads it'],['doc','Reply drafted'],['db','Tool updated'],['check','AI step done']]
  };
  var FONT=(getComputedStyle(document.body).fontFamily)||'Inter, system-ui, sans-serif';
  function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
  function ez(t){t=Math.max(0,Math.min(1,t));return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;}
  function seg(t,a,b){return Math.max(0,Math.min(1,(t-a)/(b-a)));}
  function bez(p0,p1,p2,p3,t){var u=1-t;return [u*u*u*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t*t*t*p3[0],u*u*u*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t*t*t*p3[1]];}
  var L=7.4;
  function init(cv){
    var id=cv.getAttribute('data-wf'),spec=F[id];if(!spec)return;
    var ctx=cv.getContext('2d'),w=0,h=0,dpr=1,raf=0,run=false,t0=0,lay=null;
    function layout(){
      var tall=w<470,H=h-82,nodes,sc,ox,oy,NW,NH=54,LW,LH;
      if(tall){NW=138;LW=300;LH=372;
        nodes=[{x:80,y:14,w:140},{x:80,y:112,w:140},{x:4,y:216,w:NW},{x:158,y:216,w:NW},{x:80,y:318,w:140}];
      }else{NW=124;LW=566;LH=300;
        nodes=[{x:0,y:123,w:NW},{x:147,y:123,w:NW},{x:294,y:38,w:NW},{x:294,y:208,w:NW},{x:441,y:123,w:NW}];
      }
      sc=Math.min((w-30)/LW,H/LH);sc=Math.max(.5,Math.min(1.25,sc));
      ox=(w-LW*sc)/2;oy=Math.max(10,(H-LH*sc)/2+6);
      nodes.forEach(function(n,i){n.h=NH;n.ic=spec[i][0];n.t=spec[i][1];});
      lay={tall:tall,sc:sc,ox:ox,oy:oy,n:nodes};
    }
    function size(){var r=cv.getBoundingClientRect();w=r.width;h=r.height;if(!w||!h)return false;dpr=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);layout();return true;}
    function port(n,out){var tl=lay.tall;if(tl)return out?[n.x+n.w/2,n.y+n.h]:[n.x+n.w/2,n.y];return out?[n.x+n.w,n.y+n.h/2]:[n.x,n.y+n.h/2];}
    function curve(a,b){var A=port(lay.n[a],true),B=port(lay.n[b],false),tl=lay.tall,k;
      if(tl){k=Math.max(24,(B[1]-A[1])*.5);return [A,[A[0],A[1]+k],[B[0],B[1]-k],B];}
      k=Math.max(24,(B[0]-A[0])*.5);return [A,[A[0]+k,A[1]],[B[0]-k,B[1]],B];}
    var EDG=[[0,1,1.0,1.9],[1,2,3.0,3.8],[1,3,3.0,3.9],[2,4,4.9,5.6],[3,4,5.3,5.9]];
    /* node timing: [activeStart, doneAt] */
    var NT=[[.25,1.2],[1.9,3.0],[3.8,4.9],[4.0,5.3],[5.85,6.2]];
    function draw(t){
      ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
      var ga=t<.35?t/.35:(t>L-.4?Math.max(0,(L-t)/.4):1);
      ctx.save();ctx.translate(lay.ox,lay.oy);ctx.scale(lay.sc,lay.sc);
      var i,e,c;
      /* edges */
      for(i=0;i<EDG.length;i++){
        e=EDG[i];c=curve(e[0],e[1]);
        ctx.beginPath();ctx.moveTo(c[0][0],c[0][1]);ctx.bezierCurveTo(c[1][0],c[1][1],c[2][0],c[2][1],c[3][0],c[3][1]);
        ctx.strokeStyle='rgba(155,138,240,.22)';ctx.lineWidth=1.6;ctx.stroke();
        var p=ez(seg(t,e[2],e[3]));
        if(p>0){
          var N=28,k,pt;ctx.beginPath();
          for(k=0;k<=N;k++){pt=bez(c[0],c[1],c[2],c[3],p*k/N);k?ctx.lineTo(pt[0],pt[1]):ctx.moveTo(pt[0],pt[1]);}
          ctx.strokeStyle='rgba(167,139,250,'+(.95*ga+.05)+')';ctx.lineWidth=2.2;ctx.stroke();
          if(p<1&&ga>0){
            pt=bez(c[0],c[1],c[2],c[3],p);
            var g=ctx.createRadialGradient(pt[0],pt[1],0,pt[0],pt[1],16);
            g.addColorStop(0,'rgba(220,210,255,'+ga+')');g.addColorStop(.35,'rgba(139,108,255,'+.55*ga+')');g.addColorStop(1,'rgba(139,108,255,0)');
            ctx.fillStyle=g;ctx.beginPath();ctx.arc(pt[0],pt[1],16,0,7);ctx.fill();
            ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(pt[0],pt[1],3,0,7);ctx.fill();
          }
        }
      }
      /* nodes */
      for(i=0;i<5;i++){
        var n=lay.n[i],a=NT[i][0],d=NT[i][1];
        var act=t>=a&&t<d,done=t>=d,res=i===4;
        var pr=seg(t,a,d),pulse=act?.5+.5*Math.sin(t*9):0;
        /* labels */
        if(i===0||res){ctx.font='700 10px '+FONT;ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fillStyle=res?'rgba(110,231,183,.9)':'rgba(167,139,250,.95)';
          var lab=i===0?'TRIGGER':'RESULT';if(ctx.letterSpacing!==undefined)ctx.letterSpacing='1.5px';ctx.fillText(lab,n.x+2,n.y-8);if(ctx.letterSpacing!==undefined)ctx.letterSpacing='0px';}
        ctx.save();
        if(act||(done&&res&&t<6.9)){ctx.shadowColor=res?'rgba(52,211,153,.55)':'rgba(139,108,255,.65)';ctx.shadowBlur=(res?26:18+8*pulse);}
        rr(ctx,n.x,n.y,n.w,n.h,14);
        var bg=ctx.createLinearGradient(n.x,n.y,n.x,n.y+n.h);bg.addColorStop(0,'rgba(30,23,56,.98)');bg.addColorStop(1,'rgba(16,12,30,.98)');
        ctx.fillStyle=bg;ctx.fill();ctx.restore();
        rr(ctx,n.x,n.y,n.w,n.h,14);
        ctx.lineWidth=act?1.8:1.2;
        ctx.strokeStyle=act?'rgba(167,139,250,'+(.7+.3*pulse)+')':(done&&res?'rgba(52,211,153,.75)':(done?'rgba(167,139,250,.5)':'rgba(155,138,240,.25)'));
        ctx.stroke();
        /* icon box */
        var ix=n.x+10,iy=n.y+(n.h-34)/2;
        rr(ctx,ix,iy,34,34,10);ctx.fillStyle=(done||act)?(res&&done?'rgba(52,211,153,.18)':'rgba(139,108,255,.24)'):'rgba(139,108,255,.1)';ctx.fill();
        ctx.save();ctx.translate(ix+17-9,iy+17-9);ctx.scale(.75,.75);
        ctx.strokeStyle=(res&&done)?'#6ee7b7':((done||act)?'#c4b5fd':'#8f86b8');ctx.lineWidth=1.9;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke(P(n.ic));ctx.restore();
        /* title */
        ctx.font='600 12.5px '+FONT;ctx.textAlign='left';ctx.textBaseline='middle';
        ctx.fillStyle=(done||act)?'#f3f0ff':'#b9b3d4';
        var mw=n.w-ix+n.x-34-10-8,words=n.t.split(' '),lines=[],cur='';
        words.forEach(function(wd){var tt=cur?cur+' '+wd:wd;if(ctx.measureText(tt).width>mw&&cur){lines.push(cur);cur=wd;}else cur=tt;});lines.push(cur);
        lines=lines.slice(0,2);var ty=n.y+n.h/2-(lines.length-1)*8;
        lines.forEach(function(ln,k){ctx.fillText(ln,ix+34+10,ty+k*16);});
        /* status badge */
        var bx=n.x+n.w-4,by=n.y+4;
        if(done&&ga>0.02||(done&&t<L-.4)){
          ctx.beginPath();ctx.arc(bx,by,8,0,7);ctx.fillStyle='#10b981';ctx.fill();
          ctx.save();ctx.translate(bx-5,by-5);ctx.scale(.42,.42);ctx.strokeStyle='#04130d';ctx.lineWidth=3.4;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke(P('check'));ctx.restore();
        }else if(act){
          ctx.beginPath();ctx.arc(bx,by,8,0,7);ctx.fillStyle='#1b1432';ctx.fill();
          ctx.beginPath();ctx.arc(bx,by,5.2,t*7,t*7+4.4);ctx.strokeStyle='#a78bfa';ctx.lineWidth=2;ctx.lineCap='round';ctx.stroke();
        }
        /* ports */
        [[port(n,false),i>0],[port(n,true),i<4]].forEach(function(q,k){if(!q[1])return;
          ctx.beginPath();ctx.arc(q[0][0],q[0][1],3.6,0,7);ctx.fillStyle='#0b0816';ctx.fill();ctx.lineWidth=1.4;
          ctx.strokeStyle=(k===0?(t>=EDG.filter(function(E){return E[1]===i;})[0][2]):(t>=a))?'#a78bfa':'rgba(155,138,240,.4)';ctx.stroke();});
        /* result celebration ring */
        if(res&&done){var rp=seg(t,6.2,6.9);if(rp>0&&rp<1){ctx.beginPath();rr(ctx,n.x-6*rp,n.y-6*rp,n.w+12*rp,n.h+12*rp,14+6*rp);ctx.strokeStyle='rgba(52,211,153,'+(.6*(1-rp))+')';ctx.lineWidth=2;ctx.stroke();}}
      }
      ctx.restore();
    }
    function frame(ts){raf=0;if(!run)return;if(!t0)t0=ts;draw(((ts-t0)/1000)%L);raf=requestAnimationFrame(frame);}
    function start(){if(run||reduce)return;if(!lay&&!size())return;run=true;t0=0;raf=requestAnimationFrame(frame);}
    function stop(){run=false;if(raf)cancelAnimationFrame(raf);raf=0;}
    function still(){if(size())draw(6.55);}
    if(window.ResizeObserver)new ResizeObserver(function(){if(size()&&reduce)draw(6.55);}).observe(cv.parentNode);
    if(reduce){still();return;}
    if(window.IntersectionObserver)new IntersectionObserver(function(es){es[0].isIntersecting?start():stop();},{threshold:.05}).observe(cv);
    else start();
    document.addEventListener('visibilitychange',function(){document.hidden?stop():(cv.offsetWidth&&start());});
  }
  [].slice.call(document.querySelectorAll('canvas.wf')).forEach(init);
})();
(function(){
  var IC2=[
   '<path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"/>',
   '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/><path d="M5 5l-2 2M19 5l2 2"/>',
   '<path d="M12 2l8 4.5v9L12 20l-8-4.5v-9z"/><path d="M12 11l8-4.5M12 11L4 6.5M12 11v9"/>',
   '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',
   '<path d="M6 3h4l2 5-2.5 1.5a11 11 0 005 5L16 12l5 2v4a2 2 0 01-2 2A16 16 0 014 5a2 2 0 012-2z"/>',
   '<circle cx="5" cy="6" r="2.2"/><circle cx="19" cy="6" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M7 6.6c4 0 3 4 5 4s1 4-0 5.2M17 6.6c-3 0-3 3-5 4"/>',
   '<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9 16h6"/><circle cx="12" cy="3.5" r="1"/>',
   '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
   '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 14h2M13 14h3M8 17.5h2"/>',
   '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
   '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
   '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
   '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
   '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z"/>',
   '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
   '<path d="M13 2L5 13h6l-1 9 9-12h-6z"/>'
  ];
  function ic(i){return '<div class="tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">'+IC2[i%IC2.length]+'</svg></div>';}
  var EX={
   hook:'<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
   web:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
   deploy:'<path d="M7 17a4 4 0 01-.5-8 5.5 5.5 0 0110.6 1A3.5 3.5 0 0117 17"/><path d="M12 21v-8M9 15.5l3-3 3 3"/>',
   cursor:'<path d="M5 4l14 6-6 2-2 6z"/>',
   table:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16"/>',
   server:'<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01"/>',
   doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>'
  };
  var ICONS=[["01-n8n", "05-openai-chatgpt", "14-supabase", "22-slack", "07-gemini", "17-notion", "26-docker", "10-midjourney", "21-gmail", "31-meta", "04-webhooks"], ["02-make", "18-whatsapp", "06-claude", "13-airtable", "24-vercel", "08-elevenlabs", "20-telegram", "27-github", "11-runway", "28-google-search-console", "33-instagram"], ["03-zapier", "09-vapi", "15-postgresql", "23-discord", "12-heygen", "16-google-sheets", "19-twilio", "25-nextjs", "29-google-analytics", "30-google-business-profile", "32-facebook"]];
  function tl(n){return '<div class="tile"><img src="/assets/icons/'+n+'.svg" alt="" width="76" height="76" loading="lazy" decoding="async"></div>';}
  var wall='<div class="tilewall">'+ICONS.map(function(o){var one=o.map(tl).join('');return '<div class="tcol">'+one+one+'</div>';}).join('')+'</div>';
  ['chipsHome','chipsSvc','chipsProd','chipsBlog','chipsAbout','chipsContact'].concat(SERVICES.concat(SUBS).map(function(x){return 'chips-'+x.slug;})).forEach(function(id){var e=document.getElementById(id);if(e)e.innerHTML=wall;});
})();
var SVC_OPTS=['AI Automation','AI Avatar Video Production','AI Commercial Ads','SEO & AI Search Visibility','360\u00b0 Business Consultation','Help me choose'];
var SVC_PH={'AI Automation':'We get enquiries through Facebook and WhatsApp. We\u2019d like each new lead saved in our CRM and assigned to someone for follow-up.','AI Avatar Video Production':'We want our founder\u2019s avatar to present four short videos a month. We have scripts and can record a sample.','AI Commercial Ads':'We\u2019re launching a fragrance and need three vertical ads for Instagram. We have product photos and a launch date.','SEO & AI Search Visibility':'Here\u2019s our website. We want people searching for our service in Feni to find us on Google and in AI search results.','360\u00b0 Business Consultation':'We\u2019re launching a business and need help deciding what to tackle first across our website, content, ads, and follow-up.'};
var SVC_PH_DEFAULT='Tell us what you do, what you\u2019d like to change, and any deadline you have. A website or example link helps too.';
function initSvc(R,S){var sel=R.querySelector('#c-svc'+S),ta=R.querySelector('#c-msg'+S);if(!sel)return;
  sel.innerHTML='<option value="" selected>Choose a service</option>'+SVC_OPTS.map(function(o){return '<option value="'+o.replace(/&/g,'&amp;')+'">'+o.replace(/&/g,'&amp;')+'</option>';}).join('');
  function ph(){if(ta)ta.placeholder=SVC_PH[sel.value]||SVC_PH_DEFAULT;}
  sel.addEventListener('change',ph);ph();
}
initSvc(document,'');

/* ---- contact form: country-code picker, "Help me choose" note, custom budget ---- */
function initCC(R,S,F){
  var CC=["AF|Afghanistan|93", "AX|Åland Islands|358", "AL|Albania|355", "DZ|Algeria|213", "AS|American Samoa|1684", "AD|Andorra|376", "AO|Angola|244", "AI|Anguilla|1264", "AG|Antigua & Barbuda|1268", "AR|Argentina|54", "AM|Armenia|374", "AW|Aruba|297", "AU|Australia|61", "AT|Austria|43", "AZ|Azerbaijan|994", "BS|Bahamas|1242", "BH|Bahrain|973", "BD|Bangladesh|880", "BB|Barbados|1246", "BY|Belarus|375", "BE|Belgium|32", "BZ|Belize|501", "BJ|Benin|229", "BM|Bermuda|1441", "BT|Bhutan|975", "BO|Bolivia|591", "BA|Bosnia & Herzegovina|387", "BW|Botswana|267", "BR|Brazil|55", "IO|British Indian Ocean Territory|246", "VG|British Virgin Islands|1284", "BN|Brunei|673", "BG|Bulgaria|359", "BF|Burkina Faso|226", "BI|Burundi|257", "KH|Cambodia|855", "CM|Cameroon|237", "CA|Canada|1", "CV|Cape Verde|238", "BQ|Caribbean Netherlands|599", "KY|Cayman Islands|1345", "CF|Central African Republic|236", "TD|Chad|235", "CL|Chile|56", "CN|China|86", "CX|Christmas Island|61", "CC|Cocos (Keeling) Islands|61", "CO|Colombia|57", "KM|Comoros|269", "CG|Congo|242", "CK|Cook Islands|682", "CR|Costa Rica|506", "CI|Côte d’Ivoire|225", "HR|Croatia|385", "CU|Cuba|53", "CW|Curaçao|599", "CY|Cyprus|357", "CZ|Czechia|420", "DK|Denmark|45", "DJ|Djibouti|253", "DM|Dominica|1767", "DO|Dominican Republic|1809", "CD|DR Congo|243", "EC|Ecuador|593", "EG|Egypt|20", "SV|El Salvador|503", "GQ|Equatorial Guinea|240", "ER|Eritrea|291", "EE|Estonia|372", "SZ|Eswatini|268", "ET|Ethiopia|251", "FK|Falkland Islands|500", "FO|Faroe Islands|298", "FJ|Fiji|679", "FI|Finland|358", "FR|France|33", "GF|French Guiana|594", "PF|French Polynesia|689", "GA|Gabon|241", "GM|Gambia|220", "GE|Georgia|995", "DE|Germany|49", "GH|Ghana|233", "GI|Gibraltar|350", "GR|Greece|30", "GL|Greenland|299", "GD|Grenada|1473", "GP|Guadeloupe|590", "GU|Guam|1671", "GT|Guatemala|502", "GG|Guernsey|44", "GN|Guinea|224", "GW|Guinea-Bissau|245", "GY|Guyana|592", "HT|Haiti|509", "HN|Honduras|504", "HK|Hong Kong|852", "HU|Hungary|36", "IS|Iceland|354", "IN|India|91", "ID|Indonesia|62", "IR|Iran|98", "IQ|Iraq|964", "IE|Ireland|353", "IM|Isle of Man|44", "IL|Israel|972", "IT|Italy|39", "JM|Jamaica|1876", "JP|Japan|81", "JE|Jersey|44", "JO|Jordan|962", "KZ|Kazakhstan|7", "KE|Kenya|254", "KI|Kiribati|686", "XK|Kosovo|383", "KW|Kuwait|965", "KG|Kyrgyzstan|996", "LA|Laos|856", "LV|Latvia|371", "LB|Lebanon|961", "LS|Lesotho|266", "LR|Liberia|231", "LY|Libya|218", "LI|Liechtenstein|423", "LT|Lithuania|370", "LU|Luxembourg|352", "MO|Macao|853", "MG|Madagascar|261", "MW|Malawi|265", "MY|Malaysia|60", "MV|Maldives|960", "ML|Mali|223", "MT|Malta|356", "MH|Marshall Islands|692", "MQ|Martinique|596", "MR|Mauritania|222", "MU|Mauritius|230", "YT|Mayotte|262", "MX|Mexico|52", "FM|Micronesia|691", "MD|Moldova|373", "MC|Monaco|377", "MN|Mongolia|976", "ME|Montenegro|382", "MS|Montserrat|1664", "MA|Morocco|212", "MZ|Mozambique|258", "MM|Myanmar|95", "NA|Namibia|264", "NR|Nauru|674", "NP|Nepal|977", "NL|Netherlands|31", "NC|New Caledonia|687", "NZ|New Zealand|64", "NI|Nicaragua|505", "NE|Niger|227", "NG|Nigeria|234", "NU|Niue|683", "NF|Norfolk Island|672", "KP|North Korea|850", "MK|North Macedonia|389", "MP|Northern Mariana Islands|1670", "NO|Norway|47", "OM|Oman|968", "PK|Pakistan|92", "PW|Palau|680", "PS|Palestine|970", "PA|Panama|507", "PG|Papua New Guinea|675", "PY|Paraguay|595", "PE|Peru|51", "PH|Philippines|63", "PL|Poland|48", "PT|Portugal|351", "PR|Puerto Rico|1787", "QA|Qatar|974", "RE|Réunion|262", "RO|Romania|40", "RU|Russia|7", "RW|Rwanda|250", "BL|Saint Barthélemy|590", "WS|Samoa|685", "SM|San Marino|378", "SA|Saudi Arabia|966", "SN|Senegal|221", "RS|Serbia|381", "SC|Seychelles|248", "SL|Sierra Leone|232", "SG|Singapore|65", "SX|Sint Maarten|1721", "SK|Slovakia|421", "SI|Slovenia|386", "SB|Solomon Islands|677", "SO|Somalia|252", "ZA|South Africa|27", "KR|South Korea|82", "SS|South Sudan|211", "ES|Spain|34", "LK|Sri Lanka|94", "SH|St. Helena|290", "KN|St. Kitts & Nevis|1869", "LC|St. Lucia|1758", "MF|St. Martin|590", "PM|St. Pierre & Miquelon|508", "VC|St. Vincent & Grenadines|1784", "SD|Sudan|249", "SR|Suriname|597", "SJ|Svalbard & Jan Mayen|47", "SE|Sweden|46", "CH|Switzerland|41", "SY|Syria|963", "ST|São Tomé & Príncipe|239", "TW|Taiwan|886", "TJ|Tajikistan|992", "TZ|Tanzania|255", "TH|Thailand|66", "TL|Timor-Leste|670", "TG|Togo|228", "TK|Tokelau|690", "TO|Tonga|676", "TT|Trinidad & Tobago|1868", "TN|Tunisia|216", "TR|Türkiye|90", "TM|Turkmenistan|993", "TC|Turks & Caicos Islands|1649", "TV|Tuvalu|688", "VI|U.S. Virgin Islands|1340", "UG|Uganda|256", "UA|Ukraine|380", "AE|United Arab Emirates|971", "GB|United Kingdom|44", "US|United States|1", "UY|Uruguay|598", "UZ|Uzbekistan|998", "VU|Vanuatu|678", "VA|Vatican City|39", "VE|Venezuela|58", "VN|Vietnam|84", "WF|Wallis & Futuna|681", "EH|Western Sahara|212", "YE|Yemen|967", "ZM|Zambia|260", "ZW|Zimbabwe|263"].map(function(r,i){var a=r.split('|');return {i:i,iso:a[0],n:a[1],d:a[2]};});
  var btn=R.querySelector('#ccBtn'+S);if(!btn)return;
  var pop=R.querySelector('#ccPop'+S),list=R.querySelector('#ccList'+S),q=R.querySelector('#ccSearch'+S),fl=R.querySelector('#ccFlag'+S),dl=R.querySelector('#ccDial'+S),hv=R.querySelector('#ccDialVal'+S),phone=R.querySelector('#c-phone'+S);
  function sprite(el,i){el.style.backgroundPosition=(-(i%16)*24)+'px '+(-Math.floor(i/16)*18)+'px';}
  function pick(c){sprite(fl,c.i);dl.textContent='+'+c.d;hv.value=c.d;btn.setAttribute('title',c.n);}
  function render(f){
    f=(f||'').trim().toLowerCase().replace(/^\+/,'');
    var rs=CC.filter(function(c){return !f||c.n.toLowerCase().indexOf(f)>-1||c.iso.toLowerCase()===f||c.d.indexOf(f)===0;});
    list.innerHTML=rs.length?rs.map(function(c){return '<li><button type="button" role="option" data-i="'+c.i+'"><span class="flg" style="background-position:'+(-(c.i%16)*24)+'px '+(-Math.floor(c.i/16)*18)+'px"></span><span class="cn">'+c.n+'</span><span class="cd">+'+c.d+'</span></button></li>';}).join(''):'<li class="none">No country found</li>';
  }
  function open(){pop.hidden=false;btn.setAttribute('aria-expanded','true');q.value='';render('');setTimeout(function(){q.focus({preventScroll:true});},0);}
  function close(f){pop.hidden=true;btn.setAttribute('aria-expanded','false');if(f)btn.focus({preventScroll:true});}
  btn.addEventListener('click',function(){pop.hidden?open():close();});
  q.addEventListener('input',function(){render(q.value);});
  q.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();var b=list.querySelector('button');if(b)b.click();}else if(e.key==='ArrowDown'){var b2=list.querySelector('button');if(b2){e.preventDefault();b2.focus();}}});
  list.addEventListener('click',function(e){var b=e.target.closest('button[data-i]');if(!b)return;pick(CC[+b.getAttribute('data-i')]);close(false);phone.focus();});
  list.addEventListener('keydown',function(e){var b=document.activeElement;if(e.key==='ArrowDown'&&b&&b.parentNode.nextElementSibling){e.preventDefault();var n=b.parentNode.nextElementSibling.querySelector('button');if(n)n.focus();}else if(e.key==='ArrowUp'){e.preventDefault();var p=b&&b.parentNode.previousElementSibling;if(p)p.querySelector('button').focus();else q.focus();}});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pop.hidden)close(true);});
  document.addEventListener('click',function(e){if(!pop.hidden&&!e.target.closest('#phoneBox'+S))close(false);});
  /* default country: Bangladesh time zone, else the browser's region, else Bangladesh */
  var iso='US';try{var tz=Intl.DateTimeFormat().resolvedOptions().timeZone;if(tz==='Asia/Dhaka')iso='BD';else{var m=(navigator.language||'').match(/[-_]([A-Za-z]{2})$/);if(m)iso=m[1].toUpperCase();}}catch(er){}if(F)iso=F;
  var def=CC.filter(function(c){return c.iso===iso;})[0]||CC.filter(function(c){return c.iso==='US';})[0];pick(def);
  ((R.id==='ccForm'+S)?R:R.querySelector('#ccForm'+S)).addEventListener('reset',function(){setTimeout(function(){pick(def);if(nb)nb.hidden=true;if(cb)cb.hidden=true;},0);});
  /* "Help me choose": ask what service they think they need */
  var sel=R.querySelector('#c-svc'+S),nb=R.querySelector('#svcNoteBox'+S);
  if(sel&&nb)sel.addEventListener('change',function(){nb.hidden=sel.value!=='Help me choose';});
  /* budget: custom amount field */
  var cb=R.querySelector('#bCustom'+S),ca=R.querySelector('#c-bamt'+S);
  [].slice.call(R.querySelectorAll('#bchips'+S+' input')).forEach(function(r){r.addEventListener('change',function(){var on=r.checked&&r.value==='Custom amount';if(r.checked&&cb){cb.hidden=!on;if(on&&ca)setTimeout(function(){ca.focus({preventScroll:true});},0);}});});
}
initCC(document,'');

/* Home: second copy of the project form (pre-rendered with an H suffix on its ids) */
(function(){var h=document.getElementById('ccFormH');if(!h)return;initSvc(h,'H');initCC(h,'H');})();

/* ================= SERVICES EXPLORER (Home) ================= */
(function(){
  var root=$('#svx');if(!root)return;
  var AR='<svg class="ar" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6l5 5 5-5"/></svg>';
  var cur=SERVICES[0].id;
  var tabs=SERVICES.map(function(sv,i){return '<button type="button" class="svx-tab'+(i===0?' on':'')+'" role="tab" id="svxt-'+sv.id+'" data-id="'+sv.id+'" aria-selected="'+(i===0)+'" aria-controls="svxPanel"><span class="ti">'+IC[sv.id]+'</span><span>'+SVC_DETAIL[sv.id].short+'</span></button>';}).join('');
  tabs+='<a class="svx-tab more" href="/contact/"><span>Free consultation</span><svg class="ar" viewBox="0 0 14 14" fill="none"><path d="M3 11L11 3M5 3h6v6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></a>';
  root.innerHTML='<div class="svx-tabs" role="tablist" aria-label="Services">'+tabs+'</div><div class="svx-panel" id="svxPanel" role="tabpanel"></div>';
  var panel=$('#svxPanel',root);
  function li(a){return a.map(function(x){return '<li>'+x+'</li>';}).join('');}
  function render(id){
    cur=id;var sv=SERVICES.filter(function(x){return x.id===id;})[0],d=SVC_DETAIL[id];
    panel.setAttribute('aria-labelledby','svxt-'+id);
    panel.style.animation='none';void panel.offsetWidth;panel.style.animation='';
    panel.innerHTML='<div class="svx-head"><h3>'+sv.t+'</h3><span class="svx-lab">'+d.label+'</span></div>'+d.items.map(function(it,i){
      return '<div class="svx-it'+(i===0?' open':'')+'"><button type="button" class="svx-btn" aria-expanded="'+(i===0)+'"><b>0'+(i+1)+'</b><span>'+it.t+'</span>'+AR+'</button><div class="svx-body"><div><div class="svx-in"><div><h5>/ WHO IT IS FOR</h5><ul>'+li(it.who)+'</ul><h5>/ WHAT YOU GET</h5><ul>'+li(it.fmt)+'</ul></div><div><h5>/ DESCRIPTION</h5><p>'+it.d+'</p><div class="acts">'+btn('/contact/','Free consultation','sm')+'<a class="link" href="'+U(sv.slug)+'">Learn more <svg width="12" height="12" viewBox="0 0 14 14" fill="none"><path d="M3 11L11 3M5 3h6v6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></a></div></div></div></div></div></div>';
    }).join('');
    var its=$$('.svx-it',panel);
    its.forEach(function(it){$('.svx-btn',it).addEventListener('click',function(){
      var open=it.classList.contains('open');
      its.forEach(function(o){o.classList.remove('open');$('.svx-btn',o).setAttribute('aria-expanded','false');});
      if(!open){it.classList.add('open');$('.svx-btn',it).setAttribute('aria-expanded','true');}
    });});
  }
  var tabEls=$$('.svx-tab[data-id]',root);
  function pick(id,focus){tabEls.forEach(function(t){var on=t.getAttribute('data-id')===id;t.classList.toggle('on',on);t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;if(on&&focus)t.focus();});render(id);}
  tabEls.forEach(function(t,i){
    t.tabIndex=i===0?0:-1;
    t.addEventListener('click',function(){pick(t.getAttribute('data-id'));});
    t.addEventListener('keydown',function(e){var k=e.key,n=tabEls.length,j=i;
      if(k==='ArrowRight'||k==='ArrowDown')j=(i+1)%n;else if(k==='ArrowLeft'||k==='ArrowUp')j=(i+n-1)%n;else return;
      e.preventDefault();pick(tabEls[j].getAttribute('data-id'),true);});
  });
  /* left stage: each service shows its own 3D image, crossfading when the tab changes */
  var stage=$('#svxStage'),SC={},curSc=null;
  var MK={automation:function(c){makeAutoHub(c);},avatar:function(c){makeAvatarScene(c);},ads:function(c){makeScene(c,ADS3D);},search:function(c){makeScene(c,SRCH3D);},consult:function(c){makeWheel(c,CONS3D);}};
  function showScene(id){
    if(!stage||!MK[id]||curSc===id)return;
    var prev=curSc&&SC[curSc];curSc=id;
    if(prev){prev.classList.remove('on');setTimeout(function(){if(curSc!==prev.__id)prev.style.display='none';},650);}
    var cv=SC[id];
    if(!cv){cv=SC[id]=document.createElement('canvas');cv.id='svxc-'+id;cv.__id=id;stage.appendChild(cv);cv.style.display='block';MK[id](cv);}
    cv.style.display='block';void cv.offsetWidth;cv.classList.add('on');
  }
  var _pick=pick;pick=function(id,f){_pick(id,f);showScene(id);};
  setTimeout(function(){showScene(cur);},0);
  render(cur);
})();

/* ================= COMPANY VIDEO CARD ================= */
var VIDEO_URL='https://youtu.be/hLe0nQ8hoWI';
var VIDEO_ID='hLe0nQ8hoWI';
var VIDEO_THUMB='/assets/img/intro-thumb.webp';
var EMBED_INLINE=false; /* set true on your own domain to play inside the card; the preview page cannot embed YouTube */
var PLAY='<svg width="16" height="16" viewBox="0 0 16 16"><path d="M4 2v12l10-6z" fill="#050408"/></svg>';
$$('.vslot').forEach(function(slot){
  slot.innerHTML='<div class="vcard"><img class="vthumb" src="'+VIDEO_THUMB+'" alt="Toribo IT company introduction video thumbnail" width="1600" height="690" loading="lazy" decoding="async"><div class="vmeta"><b>Ahmed Shahria</b><span>Head of Business, Toribo IT</span></div><a class="vlink" href="'+VIDEO_URL+'" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"></a><a class="vplay" href="'+VIDEO_URL+'" target="_blank" rel="noopener" aria-label="Watch the Toribo IT introduction on YouTube (opens in a new tab)"><span class="pb">'+PLAY+'</span><span><b>Introducing Toribo IT</b><small>Watch the company video</small></span></a></div>';
  var card=$('.vcard',slot);
  if(EMBED_INLINE){
    [$('.vplay',card),$('.vlink',card)].forEach(function(a){a.addEventListener('click',function(e){
      e.preventDefault();var f=document.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/'+VIDEO_ID+'?autoplay=1&rel=0';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.title='Toribo IT company introduction';f.allowFullscreen=true;
      card.classList.add('playing');card.appendChild(f);});});
  }
});


/* ===== pointer spotlight + tilt for Cases and Blog cards ===== */
(function(){
  if(reduce||!window.matchMedia('(hover:hover)').matches)return;
  var SEL='.case,.bl-card,.bl-img';
  function tgt(e){return e.target.closest&&e.target.closest(SEL);}
  document.addEventListener('pointermove',function(e){
    if(e.pointerType!=='mouse')return;var c=tgt(e);if(!c)return;
    var r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,px=x/r.width-.5,py=y/r.height-.5;
    c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');
    c.style.transform='perspective(900px) rotateX('+(-py*5).toFixed(2)+'deg) rotateY('+(px*6).toFixed(2)+'deg) translateY(-5px)';
  },{passive:true});
  document.addEventListener('pointerout',function(e){var c=tgt(e);if(c&&!c.contains(e.relatedTarget))c.style.transform='';},{passive:true});
})();


document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-scrollto]');if(!a)return;e.preventDefault();var pg=a.closest('.page'),t=pg&&pg.querySelector('[data-sec="'+a.getAttribute('data-scrollto')+'"]');if(t)t.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});});
/* ================= ROUTER ================= */
var PAGE=document.body.getAttribute('data-page')||'home';
var SLUG_GROUP=SERVICES.filter(function(x){return x.id!=='consult';}).concat(SUBS).map(function(x){return x.slug;});
var burger=$('#burger'),sheet=$('#sheet');
function closeSheet(){if(!burger||!sheet)return;burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Open menu');sheet.hidden=true;}
if(burger&&sheet){burger.addEventListener('click',function(){var open=burger.getAttribute('aria-expanded')==='true';burger.setAttribute('aria-expanded',String(!open));burger.setAttribute('aria-label',open?'Open menu':'Close menu');sheet.hidden=open;});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!sheet.hidden){closeSheet();burger.focus();}});}
function route(first){
  var h=PAGE;
  $$('.page').forEach(function(p){p.classList.toggle('active',p.id==='p-'+h);});
  $$('[data-r]').forEach(function(a){a.classList.toggle('on',a.getAttribute('data-r')===h);});
  $$('.dd-t').forEach(function(a){a.classList.toggle('on',SLUG_GROUP.indexOf(h)>=0||h==='services');});
  var dd0=$('#dd');if(dd0)dd0.classList.add('shut');
  if(typeof initSvcObj==='function')initSvcObj(h);
  closeSheet();
  setTimeout(resizeAll,30);
}

/* ================= ANIMATION LOOP ================= */
var tasks=[];
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.target.__t)e.target.__t.vis=e.isIntersecting;});}):null;
function addTask(el,fn,rs){var t={el:el,fn:fn,rs:rs,vis:!io};el.__t=t;tasks.push(t);if(io)io.observe(el);return t;}
function resizeAll(){tasks.forEach(function(t){if(t.el.offsetParent!==null){if(t.rs)t.rs();if(reduce)t.fn(2.2);}});}
window.addEventListener('resize',resizeAll);
(function loop(ms){requestAnimationFrame(loop);if(reduce)return;var t=ms/1000;for(var i=0;i<tasks.length;i++){var k=tasks[i];if(k.vis&&k.el.offsetParent!==null)k.fn(t);}})(0);

/* ----- hollow-square matrix with cursor light ----- */
function makeGrid(hero){
  var cv=$('.gridc',hero),cx=cv.getContext('2d'),st=document.createElement('canvas'),sx=st.getContext('2d');
  var P=17,S=7,w=0,h=0,d=1,mx=-999,my=-999,tmx=-999,tmy=-999;
  function build(){
    var r=hero.getBoundingClientRect();d=Math.min(window.devicePixelRatio||1,2);w=r.width;h=r.height;
    if(w<2)return;
    cv.width=st.width=Math.round(w*d);cv.height=st.height=Math.round(h*d);
    sx.setTransform(d,0,0,d,0,0);sx.clearRect(0,0,w,h);sx.strokeStyle='rgba(255,255,255,.085)';sx.lineWidth=1;
    var ox=(w%P)/2,oy=(h%P)/2;
    for(var y=oy;y<h;y+=P)for(var x=ox;x<w;x+=P)sx.strokeRect(Math.round(x)+.5,Math.round(y)+.5,S,S);
    draw(0);
  }
  function draw(){
    if(w<2)return;
    cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(st,0,0);cx.setTransform(d,0,0,d,0,0);
    if(tmx<-900){mx=-999;}else if(mx<-900){mx=tmx;my=tmy;}else{mx+=(tmx-mx)*.18;my+=(tmy-my)*.18;}
    if(mx<-900)return;
    var ox=(w%P)/2,oy=(h%P)/2,R=170;
    for(var y=Math.max(oy,Math.floor((my-R-oy)/P)*P+oy);y<Math.min(h,my+R);y+=P){
      for(var x=Math.max(ox,Math.floor((mx-R-ox)/P)*P+ox);x<Math.min(w,mx+R);x+=P){
        var dx=x+S/2-mx,dy=y+S/2-my,dist=Math.sqrt(dx*dx+dy*dy);
        if(dist<R){cx.strokeStyle='rgba(155,138,240,'+(Math.pow(1-dist/R,1.6)*.75).toFixed(3)+')';cx.strokeRect(Math.round(x)+.5,Math.round(y)+.5,S,S);}
      }
    }
  }
  hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();tmx=e.clientX-r.left;tmy=e.clientY-r.top;});
  hero.addEventListener('pointerleave',function(){tmx=-999;});
  addTask(cv,draw,build);
}
$$('[data-hero]').forEach(makeGrid);

/* ================= WEBGL MOSS OBJECTS ================= */
var NOISE=[
'vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}',
'vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}',
'vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}',
'vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}',
'float snoise(vec3 v){',
' const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);',
' vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);',
' vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);',
' vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;',
' i=mod289(i);',
' vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));',
' float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;',
' vec4 j=p-49.*floor(p*ns.z*ns.z);',
' vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);',
' vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);',
' vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);',
' vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));',
' vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;',
' vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);',
' vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));',
' p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;',
' vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;',
' return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));',
'}'].join('\n');

function glSetup(canvas,vsrc,fsrc,exts){
  var gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});
  if(!gl)return null;
  (exts||[]).forEach(function(e){gl.getExtension(e);});
  function sh(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(s));return null;}return s;}
  var vs=sh(gl.VERTEX_SHADER,vsrc),fs=sh(gl.FRAGMENT_SHADER,fsrc);if(!vs||!fs)return null;
  var pr=gl.createProgram();gl.attachShader(pr,vs);gl.attachShader(pr,fs);gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){console.error(gl.getProgramInfoLog(pr));return null;}
  gl.useProgram(pr);return {gl:gl,pr:pr};
}
function norm3(v){var l=Math.hypot(v[0],v[1],v[2])||1;return [v[0]/l,v[1]/l,v[2]/l];}
function m3(a,b){var r=[];for(var c=0;c<3;c++)for(var rr=0;rr<3;rr++){var s=0;for(var k=0;k<3;k++)s+=a[k*3+rr]*b[c*3+k];r.push(s);}return r;}
function rx(t){var c=Math.cos(t),s=Math.sin(t);return [1,0,0,0,c,s,0,-s,c];}
function ry(t){var c=Math.cos(t),s=Math.sin(t);return [c,0,-s,0,1,0,s,0,c];}
function rz(t){var c=Math.cos(t),s=Math.sin(t);return [c,s,0,-s,c,0,0,0,1];}
function projMat(){var f=1/Math.tan(32*Math.PI/360),n=.1,fa=20;return new Float32Array([f,0,0,0,0,f,0,0,0,0,(fa+n)/(n-fa),-1,0,0,2*fa*n/(n-fa),0]);}
function fail(canvas){document.body.classList.add('nogl');canvas.parentNode.classList.add('nogl');}
function sizeSquare(canvas,gl){var r=canvas.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2),s=Math.max(2,Math.round(r.width*d));if(canvas.width!==s){canvas.width=s;canvas.height=s;}gl.viewport(0,0,canvas.width,canvas.height);}

/* ---- Home: violet Earth (dotted land, slow rotation) ---- */
var EARTH_TEX='/assets/img/earth-dots.webp';
function makeEarth(canvas){
  var cop={alpha:true,premultipliedAlpha:false},gl=canvas.getContext('webgl2',cop),gl2=!!gl;
  if(!gl)gl=canvas.getContext('webgl',cop);
  if(!gl){fail(canvas);return;}
  var lodExt=gl2?true:!!gl.getExtension('EXT_shader_texture_lod');
  var vsrc=(gl2?'#version 300 es\n#define attribute in\n':'')+'attribute vec2 point;void main(){gl_Position=vec4(point,0.,1.);}';
  var head=gl2?'#version 300 es\nprecision highp float;\nout vec4 fragColor;\n#define gl_FragColor fragColor\n#define texture2D texture\n#define TEXLOD(s,u,l) textureLod(s,u,l)\n':(lodExt?'#extension GL_EXT_shader_texture_lod : enable\n#define TEXLOD(s,u,l) texture2DLodEXT(s,u,l)\n':'#define TEXLOD(s,u,l) texture2D(s,u)\n')+'precision highp float;\n';
  var ICONS=new Float32Array([-0.242,0.329,4,0.946,2.62,-0.481,0,0.886,1.763,0.896,5,0.625,-2.005,0.61,17,0.819,-1.25,-0.78,2,0.711,0.478,-0.494,1,0.88,0.772,0.381,6,0.928,-1.158,0.129,7,0.992,1.857,-0.047,8,0.999,0.161,1.061,9,0.488,-1.082,0.851,10,0.659,-0.761,-0.328,11,0.947,1.413,0.359,3,0.936,0.278,0.048,12,0.999,2.065,0.449,13,0.901,2.056,-0.52,14,0.868,0.966,0.853,15,0.658,0.23,0.509,16,0.873,2.463,0.864,18,0.649,-1.556,0.297,19,0.956,-1.189,-0.281,20,0.961,0.654,-0.117,21,0.993,2.477,-0.108,22,0.994,-1.541,0.676,23,0.78,1.755,0.275,24,0.962,0.488,0.774,25,0.715,1.375,0.69,26,0.771,-0.103,0.699,27,0.765,-1.952,0.931,28,0.597,2.173,-0.016,29,1.0,-0.887,-0.033,30,0.999,1.741,0.584,31,0.834,1.099,0.484,32,0.885]);
  var fsrc=[
  head,'uniform vec2 resolution;uniform float angle;uniform float tiltA;uniform sampler2D land;uniform sampler2D atlas;uniform vec4 ic[33];',
  'void main(){',
  ' vec2 p=(2.*gl_FragCoord.xy-resolution)/min(resolution.x,resolution.y)/.91;',
  ' float r=length(p);vec3 violet=vec3(.55,.37,.99);vec3 L=normalize(vec3(-.62,.5,.62));',
  /* soft atmosphere outside the globe: wide gradient, no thin ring */
  ' float e=smoothstep(1.,.992,r);',
  ' vec2 pn=r>0.001?p/r:vec2(0.);float lit=.45+.55*clamp(dot(pn,normalize(L.xy))*.5+.5,0.,1.);',
  ' float halo=(.085*exp(-max(r-1.,0.)*7.5)+.04*exp(-max(r-1.,0.)*2.6))*lit*step(1.,r+.008);',
  ' vec3 outc=violet;float outa=halo;',
  ' if(r>=1.){gl_FragColor=vec4(outc,outa);return;}',
  ' float z=sqrt(max(0.,1.-r*r));vec3 N=vec3(p,z);',
  ' float tilt=tiltA;float y=p.y*cos(tilt)+z*sin(tilt),depth=z*cos(tilt)-p.y*sin(tilt);',
  ' float lon=atan(p.x,depth)+angle,lat=asin(clamp(y,-1.,1.));',
  ' vec2 uv=vec2(lon/6.2831853+.5,.5-lat/3.14159265);',
  ' float ink=texture2D(land,uv).r;',
  ' float diff=max(dot(N,L),0.);float wrap=clamp(dot(N,L)*.5+.5,0.,1.);',
  ' vec3 V=vec3(0.,0.,1.);vec3 H=normalize(L+V);float spec=pow(max(dot(N,H),0.),46.);',
  ' float rim=pow(1.-z,3.2);',
  ' vec3 ocean=vec3(.010,.008,.026)+vec3(.034,.022,.085)*pow(wrap,2.4)+vec3(.26,.18,.62)*spec*.20*(1.-ink);',
  ' vec3 landc=violet*ink*(.32+1.25*diff);',
  ' vec3 atm=vec3(.32,.22,.82)*rim*(.08+.55*wrap);',
  ' vec3 color=ocean+landc*.95+atm;',
  ' color*=mix(.78,1.,smoothstep(0.,.55,z));',
  /* tool icons sitting on the surface (atlas lookup, explicit LOD so edges stay crisp) */
  ' float ia=0.;float zz=max(z,.2);float R=min(resolution.x,resolution.y)*.455;float tpp=341./(2.*.054)/R;',
  ' for(int i=0;i<33;i++){vec4 q=ic[i];float dl=lon-q.x;dl-=6.2831853*floor((dl+3.14159265)/6.2831853);',
  '  vec2 d=vec2(dl*q.w,lat-q.y)/.054;',
  '  if(abs(d.x)<1.&&abs(d.y)<1.){vec2 cell=vec2(mod(q.z,6.),floor(q.z/6.));vec2 auv=(cell+vec2(d.x*.5+.5,.5-d.y*.5))/6.;',
  '   float lod=max(0.,log2(tpp*max(1.,q.w/zz))-.35);ia=TEXLOD(atlas,auv,lod).r;}}',
  ' ia=smoothstep(.03,.97,ia)*smoothstep(.04,.34,z);',
  ' vec3 icol=vec3(.97,.95,1.)*(.74+.26*smoothstep(0.,.5,wrap));',
  ' color=mix(color,icol,ia);',
  ' gl_FragColor=vec4(color,e);}'].join('\n');
  function sh(t,src){var o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(o));return null;}return o;}
  var vs=sh(gl.VERTEX_SHADER,vsrc),fs=sh(gl.FRAGMENT_SHADER,fsrc);if(!vs||!fs){fail(canvas);return;}
  var pr=gl.createProgram();gl.attachShader(pr,vs);gl.attachShader(pr,fs);gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){fail(canvas);return;}
  gl.useProgram(pr);
  var buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  var loc=gl.getAttribLocation(pr,'point');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  var uRes=gl.getUniformLocation(pr,'resolution'),uAng=gl.getUniformLocation(pr,'angle'),uTilt=gl.getUniformLocation(pr,'tiltA'),ready=false,sa=0,last=2.2,tx0=0,ty0=0,cx0=0,cy0=0,hero=canvas.closest('.hero');
  if(hero)hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();tx0=((e.clientX-r.left)/r.width-.5);ty0=((e.clientY-r.top)/r.height-.5);});
  function draw(t){if(!ready)return;last=t;cx0+=(tx0-cx0)*.05;cy0+=(ty0-cy0)*.05;var sy=window.pageYOffset||document.documentElement.scrollTop||0;sa+=(sy*.0042-sa)*.09;gl.uniform2f(uRes,canvas.width,canvas.height);gl.uniform1f(uAng,-.55+t*.074+sa+cx0*.5);gl.uniform1f(uTilt,.2-cy0*.35);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
  var pend=2;
  function mkTex(unit,im){gl.activeTexture(gl.TEXTURE0+unit);var tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);if(unit){gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);}}
  function done(){if(--pend)return;gl.uniform1i(gl.getUniformLocation(pr,'land'),0);gl.uniform1i(gl.getUniformLocation(pr,'atlas'),1);gl.uniform4fv(gl.getUniformLocation(pr,'ic'),ICONS);ready=true;sizeSquare(canvas,gl);draw(last);}
  var img=new Image();img.onload=function(){mkTex(0,img);done();};img.src=EARTH_TEX;
  var img2=new Image();img2.onload=function(){mkTex(1,img2);done();};img2.src='/assets/img/earth-dots-2.webp';
  addTask(canvas,function(t){draw(t);},function(){sizeSquare(canvas,gl);draw(last);});
}


/* ---- Contact: violet Earth with the countries we work in highlighted (targets, pings, arcs from Dhaka) ---- */
function makeEarthC(canvas){
  var box=canvas.parentNode;
  var cop={alpha:true,premultipliedAlpha:false},gl=canvas.getContext('webgl2',cop),gl2=!!gl;
  if(!gl)gl=canvas.getContext('webgl',cop);
  if(!gl){fail(canvas);return;}
  var lodExt=gl2?true:!!gl.getExtension('EXT_shader_texture_lod');
  var vsrc=(gl2?'#version 300 es\n#define attribute in\n':'')+'attribute vec2 point;void main(){gl_Position=vec4(point,0.,1.);}';
  var head=gl2?'#version 300 es\nprecision highp float;\nout vec4 fragColor;\n#define gl_FragColor fragColor\n#define texture2D texture\n#define TEXLOD(s,u,l) textureLod(s,u,l)\n':(lodExt?'#extension GL_EXT_shader_texture_lod : enable\n#define TEXLOD(s,u,l) texture2DLodEXT(s,u,l)\n':'#define TEXLOD(s,u,l) texture2D(s,u)\n')+'precision highp float;\n';
  /* USA, Turkey, Germany, Dubai/UAE (targets) + Bangladesh (base) — lon/lat in degrees */
  var PINS=[{n:'USA',lo:-98,la:39.5},{n:'Turkey',lo:35,la:39},{n:'Germany',lo:10.5,la:51.2},{n:'Dubai',lo:55.3,la:25.2},{n:'Bangladesh · HQ',lo:90.3,la:23.8,hq:1}];
  var TV=new Float32Array(15);PINS.forEach(function(p,i){var lo=p.lo*Math.PI/180,la=p.la*Math.PI/180;TV[i*3]=Math.cos(la)*Math.sin(lo);TV[i*3+1]=Math.sin(la);TV[i*3+2]=Math.cos(la)*Math.cos(lo);});
  var CT=[[-124.7,48.4,-95,49,-89.5,48,-84.5,46.5,-82.5,43,-79,43.2,-75,45,-71.5,45,-69.2,47.4,-67,45,-70,43.7,-70.5,41.8,-74,40.5,-76,37,-75.5,35.2,-81,31.5,-80,26.5,-80.5,25.2,-82.8,28,-84,30,-89,30.2,-94,29.5,-97.2,26,-99.5,27.5,-101.5,29.7,-104.5,29.5,-106.5,31.8,-111,31.3,-114.8,32.5,-117.1,32.5,-120.5,34.5,-122.5,37.5,-124.3,40.5,-124.5,46],[-168,66,-162,70,-156,71.3,-141,69.6,-141,60,-146,61,-152,59.5,-158,57,-163,55,-158,58.5,-162,60,-165,62,-166,64],[26,40.8,29,41.2,33,42,36,41.7,41.5,41.5,43.5,41,44.8,39.7,44.2,37.2,42,37.2,38,36.8,36.2,36.6,36,36.2,32.5,36.1,30,36.3,27.5,37,26.3,38.5,26.2,40],[6,50.8,6.1,53.5,8.5,53.7,9,55,10,54.8,14,54,14.5,52.5,15,51,12.5,50.3,13.8,48.8,13,47.5,10,47.5,7.6,47.6,8.3,49,6.4,49.5],[51.6,24.2,52.5,24.1,55.2,22.7,55.7,22.9,56,24.1,56.4,26.2,55.6,25.4,54.5,24.5,53,24.2]],CB=[[88.1,26.5,89.8,26,92,25,92.5,24,92.3,21.5,91.5,22.5,90.5,22,89,21.8,88.8,22.5,88.5,24]];
  var fsrc=[
  head,'uniform vec2 resolution;uniform float angle;uniform float tiltA;uniform float time;uniform float foc;uniform sampler2D land;uniform sampler2D hl;uniform vec3 T[5];',
  'void main(){',
  ' vec2 p=(2.*gl_FragCoord.xy-resolution)/min(resolution.x,resolution.y)/.91;',
  ' float r=length(p);vec3 violet=vec3(.55,.37,.99);vec3 L=normalize(vec3(-.62,.5,.62));',
  ' float e=smoothstep(1.,.992,r);',
  ' vec2 pn=r>0.001?p/r:vec2(0.);float lit=.45+.55*clamp(dot(pn,normalize(L.xy))*.5+.5,0.,1.);',
  ' float halo=(.11*exp(-max(r-1.,0.)*7.5)+.05*exp(-max(r-1.,0.)*2.6))*lit*step(1.,r+.008)*(1.-smoothstep(1.,1.09,r));',
  ' if(r>=1.){gl_FragColor=vec4(violet,halo);return;}',
  ' float z=sqrt(max(0.,1.-r*r));vec3 N=vec3(p,z);',
  ' float tilt=tiltA;float y=p.y*cos(tilt)+z*sin(tilt),depth=z*cos(tilt)-p.y*sin(tilt);',
  ' float lon=atan(p.x,depth)+angle,lat=asin(clamp(y,-1.,1.));',
  ' vec2 uv=vec2(lon/6.2831853+.5,.5-lat/3.14159265);',
  ' float ink=texture2D(land,uv).r;float lm=smoothstep(.025,.09,TEXLOD(land,uv,3.5).r);',
  ' vec4 m=texture2D(hl,uv);float core=m.r,hq=m.g,hal=m.b*(1.-max(core,hq));',
  ' float pulse=.5+.5*sin(time*1.6);',
  ' float diff=max(dot(N,L),0.);float wrap=clamp(dot(N,L)*.5+.5,0.,1.);',
  ' vec3 V=vec3(0.,0.,1.);vec3 H=normalize(L+V);float spec=pow(max(dot(N,H),0.),46.);',
  ' float rim=pow(1.-z,3.2);',
  ' vec3 ocean=vec3(.010,.008,.026)+vec3(.034,.022,.085)*pow(wrap,2.4)+vec3(.26,.18,.62)*spec*.20*(1.-ink);',
  ' vec3 landc=violet*ink*(.30+1.15*diff);',
  ' vec3 hc=vec3(.84,.72,1.);',
  ' float hf=core*lm;',
  ' landc=mix(landc,hc*(.50+.85*diff)*(.80+.25*pulse),hf*.55);',
  ' landc+=hc*ink*hf*(.55+.45*diff);',
  ' landc=mix(landc,vec3(1.)*(.62+.7*diff),hq*lm*.8);landc+=vec3(1.)*ink*hq*lm*.5;',
  ' vec3 atm=vec3(.32,.22,.82)*rim*(.08+.55*wrap);',
  ' vec3 color=ocean+landc*.95+atm;',
  ' color+=vec3(.50,.34,1.)*hal*(.30+.20*pulse)*(.45+.7*wrap);',
  ' color*=mix(.78,1.,smoothstep(0.,.55,z));',
  ' vec3 P=vec3(cos(lat)*sin(lon),sin(lat),cos(lat)*cos(lon));',
  ' vec3 fc=vec3(0.);',
  ' for(int i=0;i<5;i++){float d=acos(clamp(dot(P,T[i]),-1.,1.));',
  '  float ph=fract(time*.30+float(i)*.2);float fo=(float(i)==foc)?1.:0.;',
  '  float u1=(d-ph*(.20+.08*fo))/.008;float u3=(d-.040)/.0035;',
  '  float ring=exp(-u1*u1)*(1.-ph)*(1.-ph);',
  '  float cr=smoothstep(.022,.010,d);float rt=exp(-u3*u3)*(.35+.5*fo);',
  '  vec3 cc=(i==4)?vec3(1.,1.,1.):vec3(.84,.70,1.);',
  '  fc+=cc*(ring*(.75+.5*fo)+cr*1.3+rt);}',
  ' for(int j=0;j<4;j++){vec3 A=T[4];vec3 B=T[j];vec3 n=normalize(cross(A,B));float ang=acos(clamp(dot(A,B),-1.,1.));',
  '  float inside=step(0.,dot(cross(A,P),n))*step(0.,dot(cross(P,B),n));',
  '  float u4=abs(dot(P,n))/.006;float line=exp(-u4*u4)*inside;',
  '  float s=acos(clamp(dot(A,P),-1.,1.))/ang;float hd=fract(time*.15+float(j)*.23);float ds=hd-s;',
  '  float tail=(ds>0.&&ds<.22)?pow(1.-ds/.22,2.):0.;',
  '  fc+=vec3(.74,.58,1.)*line*(.18+1.9*tail);}',
  ' color+=fc*smoothstep(0.,.22,z);',
  ' gl_FragColor=vec4(color,e);}'].join('\n');
  function sh(t,src){var o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(o));return null;}return o;}
  var vs=sh(gl.VERTEX_SHADER,vsrc),fs=sh(gl.FRAGMENT_SHADER,fsrc);if(!vs||!fs){fail(canvas);return;}
  var pr=gl.createProgram();gl.attachShader(pr,vs);gl.attachShader(pr,fs);gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){console.error(gl.getProgramInfoLog(pr));fail(canvas);return;}
  gl.useProgram(pr);
  var buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  var loc=gl.getAttribLocation(pr,'point');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  var uRes=gl.getUniformLocation(pr,'resolution'),uAng=gl.getUniformLocation(pr,'angle'),uTilt=gl.getUniformLocation(pr,'tiltA'),uTime=gl.getUniformLocation(pr,'time'),uFoc=gl.getUniformLocation(pr,'foc');
  /* highlight mask (equirect): r = target countries, g = base country, b = soft halo */
  function hlCanvas(){var W=1024,H=512,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,W,H);
    function path(ps){x.beginPath();ps.forEach(function(q){for(var i=0;i<q.length;i+=2){var X=(q[i]+180)/360*W,Y=(90-q[i+1])/180*H;if(i===0)x.moveTo(X,Y);else x.lineTo(X,Y);}x.closePath();});}
    x.shadowColor='#0000ff';x.shadowBlur=16;x.fillStyle='#0000ff';path(CT.concat(CB));x.fill();x.fill();
    x.shadowBlur=0;x.globalCompositeOperation='lighter';x.fillStyle='#ff0000';path(CT);x.fill();x.fillStyle='#00ff00';path(CB);x.fill();return c;}
  /* labels that follow the globe */
  var pins=PINS.map(function(p){var el=document.createElement('div');el.className='gpin'+(p.hq?' hq':'');el.innerHTML='<i></i>'+p.n;box.appendChild(el);return el;});
  var STOPS=[.42,1.26,4.683],TWO=6.2832,DW=3.6,MV=2.2,PER=DW+MV;
  function tour(t){var k=Math.floor(t/PER),n=STOPS.length,i=k%n,c=Math.floor(k/n),loc=t-k*PER;
    var a0=STOPS[i]+c*TWO,a1=(i+1<n?STOPS[i+1]:STOPS[0]+TWO)+c*TWO;
    if(loc<DW)return a0+loc*.012;var e=(loc-DW)/MV;e=e*e*(3-2*e);return a0+.012*DW+(a1-a0-.012*DW)*e;}
  var ready=false,last=2.2,lt=0,tx0=0,ty0=0,cx0=0,cy0=0,hero=canvas.closest('.hero'),CW=0,CX=0,CY=0,foc=-1,cur=null,curT=.34,rt=10;
  if(hero)hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();tx0=((e.clientX-r.left)/r.width-.5);ty0=((e.clientY-r.top)/r.height-.5);});
  function geo(){var cr=canvas.getBoundingClientRect(),br=box.getBoundingClientRect();CW=cr.width;CX=cr.left-br.left+cr.width/2;CY=cr.top-br.top+cr.height/2;}
  function near(a,ref){return a+TWO*Math.round((ref-a)/TWO);}
  function draw(t){if(!ready)return;var dt=Math.max(0,Math.min(.1,t-lt));if(reduce)dt=1;lt=t;last=t;cx0+=(tx0-cx0)*.05;cy0+=(ty0-cy0)*.05;
    var ta,tt;if(foc>=0){ta=PINS[foc].lo*Math.PI/180;tt=Math.min(.75,PINS[foc].la*Math.PI/180);}else{ta=tour(t)+cx0*.25;tt=.34-cy0*.22;}
    if(cur===null){cur=ta;curT=tt;}
    ta=near(ta,cur);var k=1-Math.exp(-dt*rt);cur+=(ta-cur)*k;curT+=(tt-curT)*k;rt+=(foc>=0?3.2-rt:10-rt)*Math.min(1,dt*(foc>=0?6:.7));
    var ang=cur,tilt=curT;
    gl.uniform2f(uRes,canvas.width,canvas.height);gl.uniform1f(uAng,ang);gl.uniform1f(uTilt,tilt);gl.uniform1f(uTime,t);gl.uniform1f(uFoc,foc);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    var R=CW*.455,ct=Math.cos(tilt),st=Math.sin(tilt),BW=box.clientWidth,L=[];
    for(var i=0;i<PINS.length;i++){var lo=PINS[i].lo*Math.PI/180-ang,la=PINS[i].la*Math.PI/180,x=Math.cos(la)*Math.sin(lo),d=Math.cos(la)*Math.cos(lo),yy=Math.sin(la);
      var ys=yy*ct-d*st,zs=d*ct+yy*st,op=Math.max(0,Math.min(1,(zs-.12)/.3));
      var px=CX+x*R,py=CY-ys*R,w=pins[i].offsetWidth,lx,ly=py;if(PINS[i].hq){lx=Math.max(8,Math.min(BW-8-w,px-w/2));ly=py+22;}else lx=(px+11+w>BW-8)?px-11-w:px+11;
      if(foc>=0&&foc!==i)op*=.3;L.push({i:i,lx:lx,ly:ly,op:op});}
    /* keep labels from stacking on each other */
    var V=L.filter(function(o){return o.op>.05;}).sort(function(a,b){return a.ly-b.ly;});
    for(var j=1;j<V.length;j++){if(V[j].ly-V[j-1].ly<24)V[j].ly=V[j-1].ly+24;}
    L.forEach(function(o){var el=pins[o.i];el.style.opacity=o.op.toFixed(2);el.style.transform='translate('+o.lx.toFixed(1)+'px,'+o.ly.toFixed(1)+'px) translateY(-50%)';});}
  function focus(i){foc=(i===foc)?-1:i;if(foc<0)rt=2.5;pins.forEach(function(el,k){el.classList.toggle('sel',k===foc);});if(reduce){cur=null;draw(last);}return foc;}
  var chips=document.getElementById('ccChips');
  if(chips)chips.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.ccf');if(!b)return;var f=focus(+b.getAttribute('data-i'));[].forEach.call(chips.children,function(c){c.classList.toggle('on',+c.getAttribute('data-i')===f);});});
  function mkTex(unit,im,mip){gl.activeTexture(gl.TEXTURE0+unit);var tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);}
  var img=new Image();img.onload=function(){mkTex(0,img);mkTex(1,hlCanvas());gl.uniform1i(gl.getUniformLocation(pr,'land'),0);gl.uniform1i(gl.getUniformLocation(pr,'hl'),1);gl.uniform3fv(gl.getUniformLocation(pr,'T[0]'),TV);ready=true;sizeSquare(canvas,gl);geo();draw(last);};img.src=EARTH_TEX;
  addTask(canvas,function(t){draw(t);},function(){sizeSquare(canvas,gl);geo();draw(last);});
}

/* ---- Home: carved moss rock (displaced sphere) ---- */
function makeRock(canvas,hero){
  var vert='precision highp float;\nattribute vec3 aPos;uniform mat3 uRot;uniform mat4 uProj;\n'+NOISE+'\n'+[
  'varying vec3 vN;varying vec3 vObj;varying float vH;varying vec3 vV;',
  'float H(vec3 d){float big=snoise(d*1.3+7.)*.30;float mid=snoise(d*3.4)*.13;float ridge=(1.-abs(snoise(d*6.)))*.05;float moss=abs(snoise(d*13.))*.022;float fine=snoise(d*26.)*.006;return big+mid+ridge+moss+fine;}',
  'void main(){vec3 d=normalize(aPos);float h=H(d);vec3 P=d*(1.+h);',
  ' vec3 up=abs(d.y)>.99?vec3(1.,0.,0.):vec3(0.,1.,0.);vec3 t1=normalize(cross(d,up));vec3 t2=cross(d,t1);float e=.022;',
  ' vec3 da=normalize(d+t1*e);vec3 db=normalize(d+t2*e);vec3 Pa=da*(1.+H(da));vec3 Pb=db*(1.+H(db));',
  ' vec3 N=normalize(cross(Pa-P,Pb-P));if(dot(N,d)<0.)N=-N;',
  ' vec3 q=uRot*P;vec4 vp=vec4(q.x,q.y,q.z-5.2,1.);vN=normalize(uRot*N);vObj=P;vH=h;vV=normalize(-vp.xyz);gl_Position=uProj*vp;}'].join('\n');
  var frag='precision highp float;\n'+NOISE+'\n'+[
  'varying vec3 vN;varying vec3 vObj;varying float vH;varying vec3 vV;uniform vec3 uCutA;uniform vec3 uCutB;uniform vec3 uCutC;',
  'void main(){',
  ' if(dot(vObj,uCutA)>.60)discard;if(dot(vObj,uCutB)>.66)discard;if(dot(vObj,uCutC)>.74)discard;',
  ' vec3 N=normalize(vN);if(dot(N,normalize(vV))<0.){gl_FragColor=vec4(.02,.012,.07,1.);return;}',
  ' vec3 L=normalize(vec3(-.55,.75,.6));float diff=max(dot(N,L),0.);float rim=pow(1.-max(dot(N,normalize(vV)),0.),3.);',
  ' float t=smoothstep(-.22,.38,vH);float sp=snoise(vObj*26.);float cl=snoise(vObj*7.+3.);',
  ' vec3 col=mix(vec3(.012,.008,.04),vec3(.07,.035,.22),t);col=mix(col,vec3(.27,.15,.72),smoothstep(.45,.95,t+cl*.25));',
  ' col+=vec3(.50,.40,.90)*max(sp,0.)*.07*t;col*=.35+diff*.95;col+=vec3(.16,.09,.50)*rim*.35;gl_FragColor=vec4(col,1.);}'].join('\n');
  var S=glSetup(canvas,vert,frag);if(!S){fail(canvas);return;}
  var gl=S.gl,pr=S.pr,pos=[],idx=[],LAT=200,LON=200,a,b;
  for(a=0;a<=LAT;a++){var th=a/LAT*Math.PI;for(b=0;b<=LON;b++){var ph=b/LON*Math.PI*2;pos.push(Math.sin(th)*Math.cos(ph),Math.cos(th),Math.sin(th)*Math.sin(ph));}}
  for(a=0;a<LAT;a++)for(b=0;b<LON;b++){var i0=a*(LON+1)+b,i1=i0+LON+1;idx.push(i0,i1,i0+1,i1,i1+1,i0+1);}
  var pb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,pb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(pos),gl.STATIC_DRAW);
  var ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);
  var loc=gl.getAttribLocation(pr,'aPos');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,0,0);
  gl.uniform3fv(gl.getUniformLocation(pr,'uCutA'),norm3([.80,.25,-.55]));gl.uniform3fv(gl.getUniformLocation(pr,'uCutB'),norm3([-.70,-.55,.45]));gl.uniform3fv(gl.getUniformLocation(pr,'uCutC'),norm3([.10,-.85,-.5]));
  gl.uniformMatrix4fv(gl.getUniformLocation(pr,'uProj'),false,projMat());
  var uRot=gl.getUniformLocation(pr,'uRot');gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
  var tx=0,ty=0,cx=0,cy=0;
  hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5);ty=((e.clientY-r.top)/r.height-.5);});
  function draw(t){cx+=(tx-cx)*.05;cy+=(ty-cy)*.05;
    var R=m3(rz(-.15),m3(rx(.35+Math.sin(t*.12)*.12+cy*.5),ry(t*.16+cx*.8)));
    gl.uniformMatrix3fv(uRot,false,new Float32Array(R));gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0);}
  addTask(canvas,function(ms){draw(ms+2.2);},function(){sizeSquare(canvas,gl);draw(2.2);});
}

/* ---- tube geometry for knot and microphone ---- */
function sub(a,b){return [a[0]-b[0],a[1]-b[1],a[2]-b[2]];}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function tube(fn,rad,tN,rN,out){
  var base=out.pos.length/3;
  for(var i=0;i<=tN;i++){
    var t=i/tN,p=fn(t),pa=fn(Math.min(1,t+.002)),pb=fn(Math.max(0,t-.002));
    var T=norm3(sub(pa,pb)),N=norm3(cross(T,[.31,.43,.85])),B=cross(T,N),r=rad(t);
    for(var j=0;j<=rN;j++){var a=j/rN*Math.PI*2,c=Math.cos(a),s=Math.sin(a),nx=N[0]*c+B[0]*s,ny=N[1]*c+B[1]*s,nz=N[2]*c+B[2]*s;
      out.pos.push(p[0]+nx*r,p[1]+ny*r,p[2]+nz*r);out.nor.push(nx,ny,nz);}
  }
  for(i=0;i<tN;i++)for(j=0;j<rN;j++){var a0=base+i*(rN+1)+j,a1=a0+rN+1;out.idx.push(a0,a1,a0+1,a1,a1+1,a0+1);}
}
function knotGeo(){
  var o={pos:[],nor:[],idx:[]},k=.36;
  tube(function(t){var u=t*Math.PI*2,r=2+Math.cos(3*u);return [r*Math.cos(2*u)*k,r*Math.sin(2*u)*k,Math.sin(3*u)*k*1.2];},function(){return .27;},520,44,o);
  return o;
}
function micGeo(){
  var o={pos:[],nor:[],idx:[]},R=.42,L=.5;
  tube(function(t){return [0,.25+(-L/2-R+t*(L+2*R)),0];},function(t){var y=-L/2-R+t*(L+2*R),ay=Math.abs(y);return ay<=L/2?R:Math.sqrt(Math.max(0,R*R-(ay-L/2)*(ay-L/2)));},200,56,o);
  tube(function(t){var a=Math.PI+t*Math.PI;return [Math.cos(a)*.72,.1+Math.sin(a)*.72,0];},function(){return .07;},120,24,o);
  tube(function(t){return [0,-.62-t*.5,0];},function(){return .075;},30,24,o);
  tube(function(t){var a=t*Math.PI*2;return [Math.cos(a)*.46,-1.14,Math.sin(a)*.46];},function(){return .06;},80,20,o);
  return o;
}
function loopGeo(){
  var o={pos:[],nor:[],idx:[]};
  tube(function(t){var u=t*Math.PI*2;return [Math.sin(u)*1.05,Math.sin(2*u)*.5,Math.cos(u)*.55+Math.sin(3*u)*.12];},function(){return .27;},520,44,o);
  return o;
}
function ringGeo(){
  var o={pos:[],nor:[],idx:[]},k=1.05;
  /* chunky rounded-square loop, like a logo mark */
  tube(function(t){var u=t*Math.PI*2,c=Math.cos(u),sn=Math.sin(u),n=4;
    var x=Math.sign(c)*Math.pow(Math.abs(c),2/n),y=Math.sign(sn)*Math.pow(Math.abs(sn),2/n);
    return [x*k,y*k,Math.sin(u*2)*.18];},function(){return .34;},360,44,o);
  return o;
}
function coilGeo(){
  var o={pos:[],nor:[],idx:[]};
  tube(function(t){var u=t*Math.PI*2,R=1.0,r=.42,n=7,q=R+r*Math.cos(n*u);return [q*Math.cos(u),q*Math.sin(u)*.92,r*Math.sin(n*u)*1.1];},function(){return .14;},900,28,o);
  return o;
}
function trefoilGeo(){
  var o={pos:[],nor:[],idx:[]},k=.3;
  tube(function(t){var u=t*Math.PI*2;return [(Math.sin(u)+2*Math.sin(2*u))*k,(Math.cos(u)-2*Math.cos(2*u))*k,-Math.sin(3*u)*k*1.3];},function(){return .26;},520,44,o);
  return o;
}
function makeMoss(canvas,geoFn,opt){
  var vert='precision highp float;\nattribute vec3 aPos;attribute vec3 aNor;uniform mat3 uRot;uniform mat4 uProj;uniform float uAmp;uniform float uFreq;uniform float uDist;\n'+NOISE+'\n'+[
  'varying vec3 vVP;varying vec3 vObj;varying float vH;varying vec3 vNb;',
  'float H(vec3 p){return (snoise(p*uFreq)*.55+(1.-abs(snoise(p*uFreq*2.4)))*.25+abs(snoise(p*uFreq*5.))*.14+snoise(p*uFreq*9.)*.05);}',
  'void main(){float h=H(aPos);vec3 P=aPos+aNor*h*uAmp;vec3 q=uRot*P;vec4 vp=vec4(q.x,q.y,q.z-uDist,1.);vVP=vp.xyz;vObj=P;vH=h;vNb=normalize(uRot*aNor);gl_Position=uProj*vp;}'].join('\n');
  var frag='#extension GL_OES_standard_derivatives : enable\nprecision highp float;\n'+NOISE+'\n'+[
  'varying vec3 vVP;varying vec3 vObj;varying float vH;varying vec3 vNb;',
  'void main(){',
  ' vec3 Nf=normalize(cross(dFdx(vVP),dFdy(vVP)));vec3 V=normalize(-vVP);if(dot(Nf,V)<0.)Nf=-Nf;',
  ' vec3 N=normalize(mix(normalize(vNb),Nf,.55));if(dot(N,V)<0.)N=Nf;',
  ' vec3 L=normalize(vec3(-.55,.75,.6));float diff=max(dot(N,L),0.);float rim=pow(1.-max(dot(N,V),0.),3.);',
  ' float t=smoothstep(-.35,.7,vH);float sp=snoise(vObj*22.);float cl=snoise(vObj*6.+3.);',
  ' vec3 col=mix(vec3(.015,.01,.05),vec3(.09,.045,.27),t);col=mix(col,vec3(.33,.19,.84),smoothstep(.5,1.,t+cl*.25));',
  ' col+=vec3(.50,.40,.90)*max(sp,0.)*.08*t;col*=.35+diff*1.0;col+=vec3(.18,.10,.55)*rim*.35;gl_FragColor=vec4(col,1.);}'].join('\n');
  var S=glSetup(canvas,vert,frag,['OES_standard_derivatives']);if(!S){fail(canvas);return;}
  var gl=S.gl,pr=S.pr,g=geoFn();
  function buf(target,data,type){var b=gl.createBuffer();gl.bindBuffer(target,b);gl.bufferData(target,data,type);return b;}
  buf(gl.ARRAY_BUFFER,new Float32Array(g.pos),gl.STATIC_DRAW);
  var lp=gl.getAttribLocation(pr,'aPos');gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,3,gl.FLOAT,false,0,0);
  buf(gl.ARRAY_BUFFER,new Float32Array(g.nor),gl.STATIC_DRAW);
  var ln=gl.getAttribLocation(pr,'aNor');gl.enableVertexAttribArray(ln);gl.vertexAttribPointer(ln,3,gl.FLOAT,false,0,0);
  buf(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(g.idx),gl.STATIC_DRAW);
  gl.uniformMatrix4fv(gl.getUniformLocation(pr,'uProj'),false,projMat());
  gl.uniform1f(gl.getUniformLocation(pr,'uAmp'),opt.amp);gl.uniform1f(gl.getUniformLocation(pr,'uFreq'),opt.freq);gl.uniform1f(gl.getUniformLocation(pr,'uDist'),opt.dist);
  var uRot=gl.getUniformLocation(pr,'uRot');gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
  function draw(t){var R=opt.rot(t);gl.uniformMatrix3fv(uRot,false,new Float32Array(R));gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawElements(gl.TRIANGLES,g.idx.length,gl.UNSIGNED_SHORT,0);}
  addTask(canvas,function(ms){draw(ms+1);},function(){sizeSquare(canvas,gl);draw(1);});
}
if($('#rock'))makeEarth($('#rock'));
/* ---- AI Automation page: layered 2.5D scene (gear hub static, 6 tool cubes orbit slowly) ---- */
var AI3D={src:'/assets/img/scene-automation.webp',hub:[0, 0, 705, 656],off:[-245, -250],cubes:[[17, 677, 202, 218], [250, 670, 207, 232], [475, 667, 230, 238], [5, 923, 226, 214], [244, 937, 219, 186], [486, 934, 208, 192]]};
/* shared ambient layer for the layered service scenes: soft violet glow + drifting light specks */
var FXPT=(function(){var a=[],i;for(i=0;i<26;i++)a.push({x:(i*397%1000)/1000,y:(i*613%1000)/1000,r:1.5+(i*7%5)*.8,s:.18+(i*11%7)*.05,w:.4+(i%5)*.18,p:i*1.37});return a;})();
function ambientFX(cx,LW,LH,t,gx,gy,px,py){
  var pulse=.5+.5*Math.sin(t*1.0),R=Math.max(LW,LH)*.42,g=cx.createRadialGradient(gx-px*10,gy-py*8,0,gx-px*10,gy-py*8,R);
  g.addColorStop(0,'rgba(140,90,255,'+(.24+.12*pulse)+')');g.addColorStop(.55,'rgba(120,70,230,'+(.07+.05*pulse)+')');g.addColorStop(1,'rgba(120,70,230,0)');
  cx.save();cx.globalAlpha=1;cx.fillStyle=g;cx.fillRect(0,0,LW,LH);cx.globalCompositeOperation='lighter';
  var still=(typeof reduce!=='undefined'&&reduce),sc=LW/1400;
  FXPT.forEach(function(q){var y=((q.y*LH-(still?0:t*q.s*60*sc))%LH+LH)%LH,x=q.x*LW+Math.sin(t*q.w+q.p)*22*sc-px*(10+q.r*5),tw=.35+.65*(.5+.5*Math.sin(t*1.4+q.p)),r=q.r*4.5*sc,h=cx.createRadialGradient(x,y,0,x,y,r);h.addColorStop(0,'rgba(215,185,255,'+(.8*tw)+')');h.addColorStop(1,'rgba(150,100,255,0)');cx.fillStyle=h;cx.beginPath();cx.arc(x,y,r,0,6.2832);cx.fill();});
  cx.restore();
}
function makeAutoHub(cv){
  var cx=cv.getContext('2d');if(!cx){fail(cv);return;}
  var img=new Image(),ok=false,last=2.2,tx=0,ty=0,px=0,py=0,L=1600,RX=590,RY=478,W=.09;
  img.onload=function(){ok=true;draw(last);};img.src=AI3D.src;
  var hero=cv.closest('.hero,[data-hero]')||cv;
  hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;},{passive:true});
  hero.addEventListener('pointerleave',function(){tx=0;ty=0;});
  function size(){var r=cv.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2),s=Math.max(2,Math.round(r.width*d));if(cv.width!==s){cv.width=s;cv.height=s;}}
  function stick(x0,y0,x1,y1,w){
    cx.lineCap='round';
    cx.strokeStyle='#7f68cc';cx.lineWidth=w;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.stroke();
    cx.strokeStyle='#c4b6ee';cx.lineWidth=w*.74;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.stroke();
    var dx=x1-x0,dy=y1-y0,l=Math.sqrt(dx*dx+dy*dy)||1,nx=-dy/l*w*.17,ny=dx/l*w*.17;
    cx.strokeStyle='#f3eeff';cx.lineWidth=w*.26;cx.beginPath();cx.moveTo(x0+nx,y0+ny);cx.lineTo(x1+nx,y1+ny);cx.stroke();
  }
  function ball(x,y,r){var g=cx.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);g.addColorStop(0,'#ffffff');g.addColorStop(.55,'#e6e0f6');g.addColorStop(1,'#a99bd3');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,6.2832);cx.fill();}
  function cube(i,P){var a=AI3D.cubes[i],k=P.k;cx.drawImage(img,a[0],a[1],a[2],a[3],P.x-a[2]*k/2,P.y-a[3]*k/2,a[2]*k,a[3]*k);}
  function draw(t){
    last=t;if(!ok)return;size();
    px+=(tx-px)*.06;py+=(ty-py)*.06;
    var s=cv.width/L;cx.setTransform(s,0,0,s,0,0);cx.clearRect(0,0,L,L);cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';
    ambientFX(cx,L,L,t,800,800,px,py);
    var hx=800-px*26,hy=800-py*18+Math.sin(t*.7)*7,P=[],n=6,i;
    for(i=0;i<n;i++){
      var th=-1.5708+i*6.2832/n+t*W,sn=Math.sin(th),k=.9+.12*(sn*.5+.5);
      P.push({i:i,x:hx+Math.cos(th)*RX+px*34*k,y:hy+sn*RY+py*22*k,k:k,s:sn,th:th});
    }
    /* sticks behind everything */
    P.forEach(function(p){var dx=hx-p.x,dy=hy-p.y,l=Math.sqrt(dx*dx+dy*dy);stick(hx,hy,p.x+dx/l*60*p.k,p.y+dy/l*60*p.k,24*p.k);});
    var back=P.filter(function(p){return p.s<.12;}).sort(function(a,b){return a.s-b.s;}),front=P.filter(function(p){return p.s>=.12;}).sort(function(a,b){return a.s-b.s;});
    function put(p){cube(p.i,p);var dx=hx-p.x,dy=hy-p.y,l=Math.sqrt(dx*dx+dy*dy);ball(p.x+dx/l*92*p.k,p.y+dy/l*92*p.k,19*p.k);}
    back.forEach(put);
    cx.drawImage(img,AI3D.hub[0],AI3D.hub[1],AI3D.hub[2],AI3D.hub[3],hx+AI3D.off[0],hy+AI3D.off[1],AI3D.hub[2],AI3D.hub[3]);
    front.forEach(put);
  }
  addTask(cv,draw,function(){size();draw(last);});
}
/* ---- AI Avatar Video page: layered scene (phones float, 4 tool cubes orbit slowly) ---- */
var AV3D={src:'/assets/img/scene-avatar.webp',sp:[{"r": "pc", "a": [1, 1, 261, 450], "o": [485, 402]}, {"r": "pr", "a": [264, 1, 240, 376], "o": [840, 429]}, {"r": "pl", "a": [506, 1, 217, 342], "o": [228, 447]}, {"r": "c", "a": [725, 1, 204, 201], "o": [982, 829]}, {"r": "c", "a": [931, 1, 189, 197], "o": [976, 215]}, {"r": "c", "a": [1, 453, 187, 177], "o": [102, 252]}, {"r": "c", "a": [190, 453, 190, 169], "o": [91, 802]}, {"r": "s", "a": [382, 453, 110, 112], "o": [388, 250]}, {"r": "s", "a": [494, 453, 105, 107], "o": [778, 907]}, {"r": "o", "a": [601, 453, 51, 51], "o": [867, 242]}, {"r": "o", "a": [654, 453, 45, 46], "o": [330, 928]}, {"r": "o", "a": [701, 453, 36, 34], "o": [139, 587]}]};
function makeAvatarScene(cv){
  var cx=cv.getContext('2d');if(!cx){fail(cv);return;}
  var LW=1380,LH=1100,OX=63,OY=-70,CXX=690,CYY=548;
  var img=new Image(),ok=false,last=2.2,tx=0,ty=0,px=0,py=0,mx=-9999,my=-9999,born=null,GL=null,PT=[],i0;
  img.onload=function(){ok=true;draw(last);};img.src=AV3D.src;
  var S=AV3D.sp,ph=[],cu=[],st=[],ob=[];
  S.forEach(function(s){var k=s.r==='c'?cu:(s.r==='s'?st:(s.r==='o'?ob:ph));k.push(s);});
  cu.forEach(function(c){var dx=c.o[0]+c.a[2]/2-627,dy=c.o[1]+c.a[3]/2-620;c.th=Math.atan2(dy/300,dx/445);c.back=Math.sin(c.th)<.1;});
  var hv=ph.map(function(){return 1;});
  for(i0=0;i0<30;i0++)PT.push({x:(i0*397%1000)/1000*LW,y:(i0*613%1000)/1000*LH,r:1.6+(i0*7%5)*.8,s:.18+(i0*11%7)*.05,w:.4+(i0%5)*.18,p:i0*1.37});
  var hero=cv.closest('.hero,[data-hero]')||cv;
  hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;var c=cv.getBoundingClientRect();mx=(e.clientX-c.left)/c.width*LW;my=(e.clientY-c.top)/c.height*LH;},{passive:true});
  hero.addEventListener('pointerleave',function(){tx=0;ty=0;mx=my=-9999;});
  function size(){var r=cv.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2),w=Math.max(2,Math.round(r.width*d)),h=Math.round(w*LH/LW);if(cv.width!==w){cv.width=w;cv.height=h;}}
  function put(s,x,y,sc,rot,al){var a=s.a;cx.save();cx.translate(x,y);if(rot)cx.rotate(rot);if(sc!==1)cx.scale(sc,sc);if(al!==undefined)cx.globalAlpha=al;cx.drawImage(img,a[0],a[1],a[2],a[3],-a[2]/2,-a[3]/2,a[2],a[3]);cx.restore();}
  function oc(s){return [s.o[0]+s.a[2]/2+OX,s.o[1]+s.a[3]/2+OY];}
  function ez(x){x=x<0?0:x>1?1:x;return 1-Math.pow(1-x,3);}
  function floor(x,y,w,sc,al){cx.save();cx.globalCompositeOperation='lighter';cx.translate(x,y);cx.scale(1,.2);var g=cx.createRadialGradient(0,0,0,0,0,w*.55*sc);g.addColorStop(0,'rgba(150,100,255,'+al+')');g.addColorStop(1,'rgba(150,100,255,0)');cx.fillStyle=g;cx.beginPath();cx.arc(0,0,w*.55*sc,0,6.2832);cx.fill();cx.restore();}
  function draw(t){
    last=t;if(!ok)return;size();
    if(born===null)born=t;var stat=(typeof reduce!=='undefined'&&reduce),it=stat?9:t-born;
    px+=(tx-px)*.06;py+=(ty-py)*.06;
    var s=cv.width/LW;cx.setTransform(s,0,0,s,0,0);cx.clearRect(0,0,LW,LH);cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';
    var ge=ez(it/1.2),pulse=.5+.5*Math.sin(t*1.0);
    /* ambient glow + drifting light specks behind everything */
    var gx=CXX-px*10,gy=CYY-py*8,gr=cx.createRadialGradient(gx,gy,0,gx,gy,520);gr.addColorStop(0,'rgba(140,90,255,'+(.26+.12*pulse)*ge+')');gr.addColorStop(.55,'rgba(120,70,230,'+(.08+.05*pulse)*ge+')');gr.addColorStop(1,'rgba(120,70,230,0)');
    cx.globalAlpha=1;cx.fillStyle=gr;cx.fillRect(0,0,LW,LH);
    cx.save();cx.globalCompositeOperation='lighter';
    PT.forEach(function(q){var y=((q.y-(stat?0:t*q.s*60))%LH+LH)%LH,x=q.x+Math.sin(t*q.w+q.p)*24-px*(10+q.r*5),tw=.35+.65*(.5+.5*Math.sin(t*1.4+q.p)),R=q.r*4.5,g=cx.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,'rgba(215,185,255,'+(.8*tw*ge)+')');g.addColorStop(1,'rgba(150,100,255,0)');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,R,0,6.2832);cx.fill();});
    cx.restore();
    /* cubes: calm float in place (no orbiting) */
    function cube(c,i){var o=oc(c),e=ez((it-.5-i*.12)/.9),p=t*.5+i*1.9,k=(1+.05*Math.sin(p))*(.8+.2*e);
      put(c,o[0]+Math.cos(p)*22-px*40,o[1]+Math.sin(p)*18-py*26,k,0,e);}
    cu.forEach(function(c,i){if(c.back)cube(c,i);});
    /* phones: pop-in, float, tilt, floor glow, glass glint, hover lift */
    var order=ph.map(function(p,i){return i;});
    var items=ph.map(function(p,i){var o=oc(p),cen=p.r==='pc',e=ez((it-.1-(cen?0:.18))/.9),
        x=o[0]-px*(cen?12:24)+(p.r==='pl'?-1:p.r==='pr'?1:0)*(1-e)*80,y=o[1]+Math.sin(t*.9+i*2.1)*(cen?8:10)-py*(cen?8:15)+(1-e)*40,
        a=p.a,over=mx>x-a[2]/2&&mx<x+a[2]/2&&my>y-a[3]/2&&my<y+a[3]/2;hv[i]+=((over?1.045:1)-hv[i])*.12;
      return {p:p,i:i,x:x,y:y,sc:(.88+.12*e)*hv[i]*(1+.01*Math.sin(t*.9+i)),al:e,hv:hv[i],cen:cen};});
    items.sort(function(u,v){return (u.cen?1:0)-(v.cen?1:0)||u.hv-v.hv;});
    items.forEach(function(m){var a=m.p.a,w=a[2],h=a[3];
      floor(m.x,m.y+h*.5*m.sc+14,w,m.sc,.3*m.al);
      cx.save();cx.translate(m.x,m.y);cx.transform(1-Math.abs(px)*.025,-px*.045,py*.05,1,0,0);cx.scale(m.sc,m.sc);cx.globalAlpha=m.al;cx.drawImage(img,a[0],a[1],w,h,-w/2,-h/2,w,h);
      var gp=((t-m.i*1.7)%6.5)/1.3;
      if(!stat&&gp>=0&&gp<=1&&m.al>.99){var tc=GL||(GL=document.createElement('canvas'));tc.width=Math.ceil(w*s)+2;tc.height=Math.ceil(h*s)+2;var g=tc.getContext('2d');g.setTransform(s,0,0,s,0,0);
        var pos=-w*.5+gp*w*2.0,gg=g.createLinearGradient(pos-w*.22,0,pos+w*.22,h*.4);gg.addColorStop(0,'rgba(255,255,255,0)');gg.addColorStop(.5,'rgba(255,255,255,.5)');gg.addColorStop(1,'rgba(255,255,255,0)');
        g.fillStyle=gg;g.fillRect(0,0,w,h);g.globalCompositeOperation='destination-in';g.drawImage(img,a[0],a[1],w,h,0,0,w,h);
        cx.globalCompositeOperation='lighter';cx.globalAlpha=Math.sin(gp*3.1416)*.9;cx.drawImage(tc,0,0,tc.width,tc.height,-w/2,-h/2,tc.width/s,tc.height/s);}
      cx.restore();});
    st.forEach(function(p,i){var o=oc(p),sc=1+.16*Math.sin(t*1.5+i*2.2),e=ez((it-.7-i*.15)/.8);put(p,o[0]-px*30,o[1]-py*20,sc*e,Math.sin(t*.5+i)*.14,(.8+.2*Math.sin(t*1.5+i*2.2))*e);});
    ob.forEach(function(p,i){var o=oc(p),e=ez((it-.6-i*.15)/.8);put(p,o[0]+Math.sin(t*.5+i*2)*11-px*34,o[1]+Math.cos(t*.6+i*1.7)*13-py*22,e,0,e);});
    cu.forEach(function(c,i){if(!c.back)cube(c,i);});
  }
  addTask(cv,draw,function(){size();draw(last);});
}
/* ---- generic layered scene (used by AI-Era Search Visibility): static art layers float, tool cubes orbit slowly ---- */
function makeScene(cv,C){
  var cx=cv.getContext('2d');if(!cx){fail(cv);return;}
  var img=new Image(),ok=false,last=2.2,tx=0,ty=0,px=0,py=0;
  img.onload=function(){if(C.ow&&img.naturalWidth<C.ow){var cv2=document.createElement('canvas');cv2.width=C.ow;cv2.height=C.oh;var c2=cv2.getContext('2d');c2.imageSmoothingQuality='high';c2.drawImage(img,0,0,C.ow,C.oh);img=cv2;}ok=true;draw(last);};img.src=C.src;
  var S=C.sp,cu=[],rest=[],ro={m:[8,.02,0,14],k:[7,.012,2.4,22],t:[6,.01,0,18],o:[0,0,0,36],s:[0,0,0,30],h:[7,.008,0,12],p:[9,.03,1.7,26]};
  S.forEach(function(s,i){s.i=i;if(s.r==='c'){s.th=Math.atan2((s.o[1]+s.a[3]/2-C.oy)/C.RY,(s.o[0]+s.a[2]/2-C.ox)/C.RX);cu.push(s);}else rest.push(s);});
  var hero=cv.closest('.hero,[data-hero]')||cv;
  hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;},{passive:true});
  hero.addEventListener('pointerleave',function(){tx=0;ty=0;});
  function size(){var r=cv.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2),w=Math.max(2,Math.round(r.width*d)),h=Math.round(w*C.LH/C.LW);if(cv.width!==w){cv.width=w;cv.height=h;}}
  function put(s,x,y,sc,rot,al){var a=s.a;cx.save();cx.translate(x,y);if(rot)cx.rotate(rot);if(sc!==1)cx.scale(sc,sc);cx.globalAlpha=al===undefined?1:al;cx.drawImage(img,a[0],a[1],a[2],a[3],-a[2]/2,-a[3]/2,a[2],a[3]);cx.restore();}
  function draw(t){
    last=t;if(!ok)return;size();
    px+=(tx-px)*.06;py+=(ty-py)*.06;
    var s=cv.width/C.LW;cx.setTransform(s,0,0,s,0,0);cx.clearRect(0,0,C.LW,C.LH);cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';
    ambientFX(cx,C.LW,C.LH,t,C.cx||C.LW/2,C.cy||C.LH/2,px,py);
    var Q=cu.map(function(c){if(C.local){var ph=t*.5+c.i*1.9,sn=Math.sin(ph),k=1+.05*sn;return {c:c,x:c.o[0]+c.a[2]/2+C.ox0+Math.cos(ph)*C.local-px*40,y:c.o[1]+c.a[3]/2+C.oy0+sn*C.local*.8-py*26,k:k,s:1};}var th=c.th+t*C.W,sn=Math.sin(th),k=.93+.13*(sn*.5+.5);return {c:c,x:C.cx+Math.cos(th)*C.RX+px*40*k,y:C.cy+sn*C.RY+py*26*k,k:k,s:sn};});
    var back=Q.filter(function(p){return p.s<.1;}).sort(function(a,b){return a.s-b.s;}),front=Q.filter(function(p){return p.s>=.1;}).sort(function(a,b){return a.s-b.s;});
    back.forEach(function(p){put(p.c,p.x,p.y,p.k,0,.96);});
    var order={h:1,m:1,k:2,p:2,t:3,s:4,o:5};
    rest.slice().sort(function(a,b){return order[a.r]-order[b.r];}).forEach(function(p,n){
      var o=[p.o[0]+p.a[2]/2+C.ox0,p.o[1]+p.a[3]/2+C.oy0],q=ro[p.r],ph=q[2]+p.i*1.9;
      if(p.r==='s'){var sc=1+.15*Math.sin(t*1.5+ph);put(p,o[0]-px*q[3],o[1]-py*20,sc,C.still?0:Math.sin(t*.5+ph)*.15,.82+.18*Math.sin(t*1.5+ph));}
      else if(p.r==='o'){put(p,o[0]+Math.sin(t*.5+ph)*11-px*q[3],o[1]+Math.cos(t*.6+ph)*13-py*22,1,0);}
      else if(p.r==='t'&&C.ta){put(p,o[0]+Math.sin(t*.7+ph)*C.ta*.55-px*q[3],o[1]+Math.sin(t*1.05+ph*1.3)*C.ta-py*q[3]*.6,1,0);}
      else{put(p,o[0]-px*q[3],o[1]+Math.sin(t*.9+ph)*q[0]-py*q[3]*.6,1,C.still?0:Math.sin(t*.55+ph)*q[1]);}
    });
    front.forEach(function(p){put(p.c,p.x,p.y,p.k,0,1);});
  }
  addTask(cv,draw,function(){size();draw(last);});
}
var SRCH3D={ow:1700,oh:699,src:'/assets/img/scene-search.webp',LW:1650,LH:1060,ox0:26,oy0:40,ox:800,oy:490,cx:826,cy:530,RX:700,RY:400,W:.085,local:20,ta:20,still:1,sp:[{"r": "c", "a": [1, 556, 134, 142], "o": [502, 49]}, {"r": "c", "a": [1296, 1, 177, 162], "o": [1373, 52]}, {"r": "c", "a": [299, 556, 142, 129], "o": [74, 134]}, {"r": "c", "a": [137, 556, 160, 131], "o": [1379, 393]}, {"r": "c", "a": [443, 556, 147, 119], "o": [50, 555]}, {"r": "c", "a": [1475, 1, 188, 158], "o": [1394, 714]}, {"r": "s", "a": [820, 556, 108, 108], "o": [629, 107]}, {"r": "s", "a": [1344, 556, 53, 62], "o": [348, 458]}, {"r": "o", "a": [1399, 556, 44, 43], "o": [998, 760]}, {"r": "o", "a": [1445, 556, 45, 43], "o": [274, 773]}, {"r": "t", "a": [1143, 556, 199, 101], "o": [368, 803]}, {"r": "t", "a": [930, 556, 211, 105], "o": [578, 815]}, {"r": "t", "a": [592, 556, 226, 109], "o": [804, 827]}, {"r": "m", "a": [1, 1, 558, 553], "o": [196, 205]}, {"r": "k", "a": [561, 1, 733, 515], "o": [657, 210]}]};
var ADS3D={src:'/assets/img/scene-ads.webp',LW:1620,LH:1030,ox0:24,oy0:14,ox:790,oy:500,cx:814,cy:514,RX:690,RY:370,W:.085,local:30,sp:[{"r": "h", "a": [1, 1, 1359, 747], "o": [109, 44]}, {"r": "p", "a": [1, 750, 246, 210], "o": [474, 596]}, {"r": "c", "a": [249, 750, 196, 174], "o": [1342, 783]}, {"r": "c", "a": [594, 750, 155, 144], "o": [108, 94]}, {"r": "c", "a": [751, 750, 165, 143], "o": [44, 691]}, {"r": "c", "a": [447, 750, 145, 148], "o": [733, 785]}, {"r": "s", "a": [918, 750, 120, 120], "o": [425, 65]}, {"r": "s", "a": [1040, 750, 114, 113], "o": [954, 740]}]};
/* ---- 360 Consultation page: static hub + ring, 8 service panels float in place (no rotation) ---- */
var CONS3D={ow:2100,oh:626,src:'/assets/img/scene-consult.webp',LW:1254,LH:1254,sp:[{"r":"p","a":[0,0,328,328],"o":[789,781]},{"r":"p","a":[330,0,322,325],"o":[93,775]},{"r":"p","a":[654,0,313,316],"o":[435,898]},{"r":"p","a":[969,0,333,304],"o":[899,449]},{"r":"p","a":[1304,0,306,297],"o":[18,458]},{"r":"p","a":[1612,0,311,295],"o":[121,137]},{"r":"p","a":[0,330,316,294],"o":[792,132]},{"r":"p","a":[318,330,299,290],"o":[466,14]}]};
function makeWheel(cv,C){
  var cx=cv.getContext('2d');if(!cx){fail(cv);return;}
  var img=new Image(),ok=false,last=2.2,tx=0,ty=0,px=0,py=0,mx=-9999,my=-9999,born=null,P=C.sp.slice(),HC=603,F=.88,GL=null,PT=[],hv=P.map(function(){return 1;});
  var i;for(i=0;i<30;i++){PT.push({x:(i*397%1000)/1000*C.LW,y:(i*613%1000)/1000*C.LH,r:1.6+(i*7%5)*.8,s:.18+(i*11%7)*.05,w:.4+(i%5)*.18,p:i*1.37});}
  img.onload=function(){if(C.ow&&img.naturalWidth<C.ow){var cv2=document.createElement('canvas');cv2.width=C.ow;cv2.height=C.oh;var c2=cv2.getContext('2d');c2.imageSmoothingQuality='high';c2.drawImage(img,0,0,C.ow,C.oh);img=cv2;}ok=true;draw(last);};img.src=C.src;
  var hero=cv.closest('.hero,[data-hero]')||cv;
  hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;var c=cv.getBoundingClientRect();mx=(e.clientX-c.left)/c.width*C.LW;my=(e.clientY-c.top)/c.height*C.LH;},{passive:true});
  hero.addEventListener('pointerleave',function(){tx=0;ty=0;mx=my=-9999;});
  function size(){var r=cv.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2),w=Math.max(2,Math.round(r.width*d)),h=Math.round(w*C.LH/C.LW);if(cv.width!==w){cv.width=w;cv.height=h;}}
  function ez(x){x=x<0?0:x>1?1:x;return 1-Math.pow(1-x,3);}
  function draw(t){
    last=t;if(!ok)return;size();
    if(born===null)born=t;var it=(typeof reduce!=='undefined'&&reduce)?9:t-born,stat=(typeof reduce!=='undefined'&&reduce);
    px+=(tx-px)*.06;py+=(ty-py)*.06;
    var s=cv.width/C.LW;cx.setTransform(s,0,0,s,0,0);cx.clearRect(0,0,C.LW,C.LH);cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';
    var pulse=.5+.5*Math.sin(t*1.0),ge=ez(it/1.2);
    /* soft ambient glow in the middle (no shapes) */
    var gx=HC-px*10,gy=HC-py*8,gr=cx.createRadialGradient(gx,gy,0,gx,gy,380);gr.addColorStop(0,'rgba(140,90,255,'+(.26+.14*pulse)*ge+')');gr.addColorStop(.55,'rgba(120,70,230,'+(.08+.05*pulse)*ge+')');gr.addColorStop(1,'rgba(120,70,230,0)');
    cx.globalAlpha=1;cx.fillStyle=gr;cx.fillRect(0,0,C.LW,C.LH);
    /* drifting light specks */
    cx.save();cx.globalCompositeOperation='lighter';
    PT.forEach(function(q){var y=((q.y-(stat?0:t*q.s*60))%C.LH+C.LH)%C.LH,x=q.x+Math.sin(t*q.w+q.p)*22-px*(10+q.r*5),tw=.35+.65*(.5+.5*Math.sin(t*1.4+q.p)),R=q.r*4,g=cx.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,'rgba(215,185,255,'+(.8*tw*ge)+')');g.addColorStop(1,'rgba(150,100,255,0)');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,R,0,6.2832);cx.fill();});
    cx.restore();
    /* panels: pop-in, float with depth, tilt toward the cursor, floor glow, light glint, hover lift */
    var items=P.map(function(p,n){
      var e=ez((it-.15-n*.1)/.9),a=p.o[0]+p.a[2]/2,b=p.o[1]+p.a[3]/2,dxc=a-HC,dyc=b-HC,l=Math.hypot(dxc,dyc)||1,off=(1-e)*90,dp=.8+.4*((n*3)%5)/4,
        fx=Math.sin(t*.7+n*1.3)*12,fy=Math.cos(t*.55+n*1.7)*14,
        ox=dxc*(F-1)-px*18*dp+fx-dxc/l*off,oy=dyc*(F-1)-py*14*dp+fy-dyc/l*off,
        cx0=a+ox,cy0=b+oy,over=mx>cx0-p.a[2]/2&&mx<cx0+p.a[2]/2&&my>cy0-p.a[3]/2&&my<cy0+p.a[3]/2;
      hv[n]+=((over?1.07:1)-hv[n])*.12;
      return {p:p,n:n,x:cx0,y:cy0,fy:fy,sc:.97*(.86+.14*e)*(1+.014*Math.sin(t*.9+n*1.1))*hv[n],al:e,hv:hv[n]};});
    items.sort(function(u,v){return u.hv-v.hv;});
    items.forEach(function(m){var a=m.p.a,w=a[2],h=a[3];
      /* glow on the floor under the card, shrinks when the card floats up */
      cx.save();cx.globalCompositeOperation='lighter';cx.translate(m.x,m.y+h*.5*m.sc+16-m.fy*.6);cx.scale(1,.2);
      var sg=cx.createRadialGradient(0,0,0,0,0,w*.52*m.sc);sg.addColorStop(0,'rgba(150,100,255,'+(.34*m.al*(1-m.fy*.012))+')');sg.addColorStop(1,'rgba(150,100,255,0)');cx.fillStyle=sg;cx.beginPath();cx.arc(0,0,w*.52*m.sc,0,6.2832);cx.fill();cx.restore();
      /* card, with a slight 3D tilt toward the pointer */
      cx.save();cx.translate(m.x,m.y);cx.transform(1-Math.abs(px)*.03,-px*.05,py*.06,1,0,0);cx.scale(m.sc,m.sc);cx.globalAlpha=m.al;cx.drawImage(img,a[0],a[1],w,h,-w/2,-h/2,w,h);
      /* light glint sweeping across the card every few seconds */
      var gp=((t-m.n*.9)%7)/1.2;
      if(!stat&&gp>=0&&gp<=1&&m.al>.99){var tc=GL||(GL=document.createElement('canvas')),k=s*m.sc;tc.width=Math.ceil(w*s)+2;tc.height=Math.ceil(h*s)+2;var g=tc.getContext('2d');g.setTransform(s,0,0,s,0,0);
        var pos=-w*.6+gp*w*2.2,gg=g.createLinearGradient(pos-w*.2,0,pos+w*.2,h*.35);gg.addColorStop(0,'rgba(255,255,255,0)');gg.addColorStop(.5,'rgba(255,255,255,.55)');gg.addColorStop(1,'rgba(255,255,255,0)');
        g.fillStyle=gg;g.fillRect(0,0,w,h);g.globalCompositeOperation='destination-in';g.drawImage(img,a[0],a[1],w,h,0,0,w,h);
        cx.globalCompositeOperation='lighter';cx.globalAlpha=Math.sin(gp*3.1416);cx.drawImage(tc,0,0,tc.width,tc.height,-w/2,-h/2,tc.width/s,tc.height/s);}
      cx.restore();});
  }
  addTask(cv,draw,function(){size();draw(last);});
}
var SVC3D={
 automation:[knotGeo,{amp:.1,freq:2.4,dist:5.4,rot:function(t){return m3(rz(-.3),m3(rx(.4+Math.sin(t*.2)*.1),ry(-t*.2)));}}],
 avatar:[loopGeo,{amp:.1,freq:2.3,dist:5.5,rot:function(t){return m3(rz(.35),m3(rx(.5+Math.sin(t*.25)*.08),ry(t*.24)));}}],
 ads:[ringGeo,{amp:.1,freq:2.2,dist:5.9,rot:function(t){return m3(rz(-.15),m3(rx(.5+Math.sin(t*.2)*.1),ry(.7+Math.sin(t*.28)*.8)));}}],
 search:[coilGeo,{amp:.09,freq:2.6,dist:5.3,rot:function(t){return m3(rz(.5),m3(rx(.85+Math.sin(t*.2)*.1),ry(t*.2)));}}],
 consult:[trefoilGeo,{amp:.1,freq:2.3,dist:5.4,rot:function(t){return m3(rz(.2),m3(rx(.5+Math.sin(t*.22)*.1),ry(t*.25)));}}]
};
SVC3D.voice=[loopGeo,{amp:.1,freq:2.5,dist:5.2,rot:function(t){return m3(rz(-.4),m3(rx(.3+Math.sin(t*.3)*.1),ry(t*.3)));}}];
SVC3D.chatbot=[ringGeo,{amp:.1,freq:2.4,dist:5.9,rot:function(t){return m3(rz(.3),m3(rx(.6),ry(-.4+Math.sin(t*.3)*.8)));}}];
SVC3D.workflow=[knotGeo,{amp:.1,freq:2.8,dist:5.4,rot:function(t){return m3(rz(.6),m3(rx(.2+Math.sin(t*.2)*.1),ry(t*.25)));}}];
SVC3D.crm=[trefoilGeo,{amp:.1,freq:2.6,dist:5.4,rot:function(t){return m3(rz(-.3),m3(rx(.7),ry(-t*.22)));}}];
SVC3D.bpa=[coilGeo,{amp:.09,freq:2.4,dist:5.3,rot:function(t){return m3(rz(-.4),m3(rx(1+Math.sin(t*.2)*.1),ry(-t*.2)));}}];
SVC3D.custom=[loopGeo,{amp:.1,freq:2.1,dist:5.6,rot:function(t){return m3(rz(.7),m3(rx(.6),ry(t*.22)));}}];
var SVC3D_DONE={};
function initSvcObj(h){
  SERVICES.concat(SUBS).forEach(function(sv){if(sv.slug!==h||SVC3D_DONE[h])return;SVC3D_DONE[h]=1;var c=SVC3D[sv.id],cv=document.getElementById('obj-'+sv.slug);if(cv){if(sv.id==='automation')makeAutoHub(cv);else if(sv.id==='avatar')makeAvatarScene(cv);else if(sv.id==='search')makeScene(cv,SRCH3D);else if(sv.id==='ads')makeScene(cv,ADS3D);else if(sv.id==='consult')makeWheel(cv,CONS3D);else makeMoss(cv,c[0],c[1]);}});
}

/* ================= 2D DECOR CANVASES ================= */
/* glowing point-cloud orb */
function torusPts(N,M,tw){var p=[];for(var i=0;i<N;i++){var u=i/N*Math.PI*2,r=.36+.15*Math.sin(u*tw);for(var j=0;j<M;j++){var v=j/M*Math.PI*2+u*1.5,rr=1+r*Math.cos(v);p.push([rr*Math.cos(u),rr*Math.sin(u),r*Math.sin(v)*1.3]);}}return p;}
function cloud(canvas,pts,scale,speed,off,dot){
  var cx=canvas.getContext('2d'),w=0,h=0,d=1;
  function rs(){var r=canvas.getBoundingClientRect();d=Math.min(window.devicePixelRatio||1,2);w=Math.max(2,r.width);h=Math.max(2,r.height);canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);}
  function draw(t){t=t+off;cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,w,h);
    var ay=t*speed,ax=.9+Math.sin(t*.25)*.25,cy=Math.cos(ay),sy=Math.sin(ay),cxx=Math.cos(ax),sxx=Math.sin(ax),B=[[],[],[],[],[]],sc=Math.min(w,h)*scale;
    for(var k=0;k<pts.length;k++){var p=pts[k],x=p[0]*cy+p[2]*sy,z=-p[0]*sy+p[2]*cy,y=p[1],y2=y*cxx-z*sxx,z2=y*sxx+z*cxx,dd=3.4/(3.4+z2),b=Math.max(0,Math.min(4,Math.floor((z2+1.6)/3.2*5)));B[4-b].push(w/2+x*dd*sc,h/2+y2*dd*sc,dd);}
    var al=[.25,.4,.62,.85,1];
    for(var q=0;q<5;q++){cx.fillStyle='rgba(155,138,240,'+al[q]+')';var a=B[q];for(var m=0;m<a.length;m+=3){var s=dot*a[m+2];cx.fillRect(a[m]-s/2,a[m+1]-s/2,s,s);}}
  }
  addTask(canvas,draw,function(){rs();draw(2);});
}
$$('.vorb').forEach(function(c,i){cloud(c,torusPts(100,22,5),.36,-.4,3+i*2,2.2);});


/* static fine dithered grain (trust section) */
$$('canvas.grain[data-v="t"]').forEach(function(cv){
  var ctx=cv.getContext('2d'),CELL=2;
  function hash(x,y){var n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n);}
  function render(){
    var r=cv.getBoundingClientRect();if(r.width<2)return;
    var W=Math.ceil(r.width/CELL),H=Math.ceil(r.height/CELL);cv.width=W;cv.height=H;
    var img=ctx.createImageData(W,H),d=img.data,asp=W/H;
    for(var y=0;y<H;y++){for(var x=0;x<W;x++){
      var u=x/W,v=y/H,
        a=Math.exp(-(Math.pow((u-.27)*1.0,2)/.045+Math.pow((v-.55)/.62,2)/.30*.9)),
        b=Math.exp(-(Math.pow((u-.80)/.30,2)+Math.pow((v-.35)/.45,2)))*.38,
        c=Math.exp(-(Math.pow((u-.52)/.45,2)+Math.pow((v-.95)/.25,2)))*.22,
        cloud=.5+.5*Math.sin(u*9.1+Math.sin(v*6.3)*1.7)*Math.cos(v*7.7-u*3.1),
        I=(a*(.62+.38*cloud)+b*.8+c*.7),
        n=hash(x,y),
        val=I+(n-.5)*.62-.10;
      val=Math.max(0,Math.min(1,val));val=val*val*(3-2*val);
      var p=(y*W+x)*4,g=val*190;
      d[p]=g*.42;d[p+1]=g*.24;d[p+2]=g*.97;d[p+3]=255;
    }}
    ctx.putImageData(img,0,0);
  }
  addTask(cv,function(){},render);
});

/* grainy animated gradient (other panels) */
$$('canvas.grain:not([data-v="t"])').forEach(function(cv){
  var v=cv.getAttribute('data-v'),off=document.createElement('canvas'),oc=off.getContext('2d'),ctx=cv.getContext('2d'),W=260,H=150,last=0;
  function fit(){var r=cv.getBoundingClientRect();H=Math.max(60,Math.round(W*r.height/Math.max(r.width,1)));cv.width=off.width=W;cv.height=off.height=H;}
  function frame(t){
    oc.globalCompositeOperation='source-over';oc.fillStyle='#090614';oc.fillRect(0,0,W,H);oc.globalCompositeOperation='lighter';
    var bl=v==='1'?[[.2+.25*Math.sin(t*.5),.3+.2*Math.cos(t*.4),.55,'rgba(96,64,222,.85)'],[.7+.2*Math.cos(t*.35),.7+.2*Math.sin(t*.6),.6,'rgba(40,15,139,.9)'],[.5+.3*Math.sin(t*.3+2),.1+.2*Math.cos(t*.5),.4,'rgba(190,174,255,.55)']]:
    [[.8+.15*Math.sin(t*.5),.4+.25*Math.cos(t*.45),.6,'rgba(111,83,222,.85)'],[.5+.25*Math.cos(t*.3),.9+.1*Math.sin(t*.7),.5,'rgba(36,13,127,.9)'],[.95+.05*Math.sin(t*.4),.1+.2*Math.cos(t*.6),.4,'rgba(209,198,255,.5)']];
    bl.forEach(function(b){var g=oc.createRadialGradient(b[0]*W,b[1]*H,0,b[0]*W,b[1]*H,b[2]*W);g.addColorStop(0,b[3]);g.addColorStop(1,'rgba(0,0,0,0)');oc.fillStyle=g;oc.fillRect(0,0,W,H);});
    var img=oc.getImageData(0,0,W,H),d=img.data;
    for(var i=0;i<d.length;i+=4){var lum=d[i+2]/255,n=(Math.random()-.5)*(60+lum*140);d[i]=Math.max(0,d[i]+n*.4);d[i+1]=Math.max(0,d[i+1]+n*.25);d[i+2]=Math.max(0,d[i+2]+n);}
    ctx.putImageData(img,0,0);
  }
  addTask(cv,function(t){if(t-last<.066)return;last=t;frame(t);},function(){fit();frame(0);});
});

/* blog post covers: small hollow-square art */
$$('canvas[data-post]').forEach(function(cv){
  var v=+cv.getAttribute('data-post'),cx=cv.getContext('2d'),w=0,h=0,d=1;
  function rs(){var r=cv.getBoundingClientRect();d=Math.min(window.devicePixelRatio||1,2);w=Math.max(2,r.width);h=Math.max(2,r.height);cv.width=Math.round(w*d);cv.height=Math.round(h*d);draw(0);}
  function draw(t){
    cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,w,h);
    var g=cx.createRadialGradient(w*(.3+.4*((v*37)%10)/10),h*.2,0,w*.5,h*.5,w*.8);g.addColorStop(0,'rgba(96,66,215,.45)');g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.fillRect(0,0,w,h);
    var P=15,S=6,cxp=w*(.25+((v*53)%60)/100),cyp=h*(.3+((v*29)%40)/100);
    for(var y=4;y<h;y+=P)for(var x=4;x<w;x+=P){
      var dx=x-cxp,dy=y-cyp,dist=Math.sqrt(dx*dx+dy*dy),wave=.5+.5*Math.sin(dist*.045-t*1.2+v);
      cx.strokeStyle='rgba(155,138,240,'+(.06+.5*Math.pow(wave,3)*Math.max(0,1-dist/(w*.6))).toFixed(3)+')';cx.strokeRect(Math.round(x)+.5,Math.round(y)+.5,S,S);
    }
  }
  addTask(cv,function(t){if(Math.floor(t*20)%2)return;draw(t);},rs);
});

/* ================= WORD REVEAL ================= */
$$('.reveal').forEach(function(rv){
  var hl=(rv.getAttribute('data-hl')||'').split(','),words=rv.textContent.trim().split(/\s+/);rv.textContent='';
  var spans=words.map(function(wd){var s=document.createElement('span');s.className='w'+(hl.indexOf(wd.replace(/[^\w]/g,''))>-1?' hl':'');s.textContent=wd;rv.appendChild(s);rv.appendChild(document.createTextNode(' '));return s;});
  function upd(){if(rv.offsetParent===null)return;var r=rv.getBoundingClientRect(),vh=window.innerHeight,p=reduce?1:Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height+vh*.35))),n=Math.round(p*spans.length*1.05);spans.forEach(function(s,i){s.classList.toggle('lit',i<n);});}
  window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);upd();
});


/* ================= MOTION: blur-in headlines + fade-up sections ================= */
(function(){
  var H='.hero h1,.hero h2.t2,.sec h2,.svx-title,.trust-full h2,.cases h2,.band-in h2,.xp-t h2,.bl h2';
  var F='.tm-card,.panel.valued,.about-row,.svx-main,.trust-in,.cases-head,.case-row,.ind,.sec-head,.grainbox,.bl,.xp,.pgrid,.svc-wrap,.founder,.contact-in,.sshow,.wtile,.lcard,.fcard.bio,.where,.csteps .pstep,.cprice,.flag,.cinfo .panel,.faq,.lav,.pkg,.svcpage .sshow,.yt-head,.yt-rail,.bl-track';
  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12,rootMargin:'0px 0px -6% 0px'}):null;
  function watch(el){if(io)io.observe(el);else el.classList.add('in');}
  function split(el,base){var i=0;(function walk(n){[].slice.call(n.childNodes).forEach(function(c){
    if(c.nodeType===3){var f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(p){if(!p)return;
      if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(' '));}else{var s=document.createElement('span');s.className='bw';s.style.setProperty('--d',(base+Math.min(i++,18)*60)+'ms');s.textContent=p;f.appendChild(s);}});n.replaceChild(f,c);}
    else if(c.nodeType===1&&c.tagName!=='BR')walk(c);});})(el);}
  $$(H).forEach(function(h){if(h.__bw)return;h.__bw=1;split(h,h.closest('.hero')?220:0);watch(h);});
  $$(F).forEach(function(f){if(f.__fx)return;f.__fx=1;f.classList.add('fx');watch(f);});
  $$('.vslot').forEach(function(v){v.classList.add('fx','fx-v');watch(v);});
})();

/* ================= SLIDER ================= */
(function(){
  var slides=$$('#slider .slide'),dots=$('#dots'),cur=0,timer;
  if(!dots||!slides.length)return;
  slides.forEach(function(_,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Slide '+(i+1));b.addEventListener('click',function(){go(i);restart();});dots.appendChild(b);});
  function go(i){cur=i;slides.forEach(function(s,k){s.classList.toggle('on',k===i);});[].forEach.call(dots.children,function(d,k){d.classList.toggle('on',k===i);});}
  function restart(){clearInterval(timer);if(!reduce)timer=setInterval(function(){go((cur+1)%slides.length);},5500);}
  go(0);restart();
})();

/* ================= CASES ================= */
(function(){
  var CASES=[
   {t:'Floxny',w:'FLOXNY',f:'Dental practices',sv:'18-module n8n automation system',url:'https://floxny.com'},
   {t:'Alaap CRM',w:'ALAAP',f:'Messaging and CRM',sv:'WhatsApp and Messenger automation CRM',url:'https://alaap-crm.vercel.app'},
   {t:'Salon AI Operating System',w:'SALON AI',f:'Salons',sv:'All-in-one n8n automation',href:'/products/'},
   {t:'Real Estate AI Voice Agent',w:'VOICE AI',f:'Real estate',sv:'Vapi, n8n and Airtable voice agent',href:'/products/'}
  ];
  var row=$('#caseRow');if(!row)return;
  var AR='<svg viewBox="0 0 14 14" fill="none"><path d="M3 11L11 3M5 3h6v6" stroke="#050408" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  row.innerHTML=CASES.map(function(c,i){
    var ext=c.url?' target="_blank" rel="noopener"':'';
    return '<a class="case" style="--i:'+i+'" href="'+(c.url||c.href)+'"'+ext+' draggable="false" aria-label="'+c.t+'"><span class="cpill'+(c.url?'':' soon')+'"><i></i>'+(c.url?'Live':'Coming soon')+'</span><h3>'+c.t+'</h3><canvas data-i="'+i+'" aria-hidden="true"></canvas><div class="cm"><div><span><b>Field:</b>'+c.f+'</span><span><b>Service:</b>'+c.sv+'</span></div><span class="go">'+AR+'</span></div></a>';
  }).join('');
  /* extruded 3D-looking wordmark */
  $$('canvas',row).forEach(function(cv){
    var i=+cv.getAttribute('data-i'),c=CASES[i],cx=cv.getContext('2d'),w=0,h=0,d=1,hov=0,tx=0,ty=0,card=cv.parentNode;
    card.addEventListener('pointermove',function(e){var r=card.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*2;ty=((e.clientY-r.top)/r.height-.5)*2;hov=1;});
    card.addEventListener('pointerleave',function(){hov=0;tx=ty=0;});
    function rs(){var r=cv.getBoundingClientRect();d=Math.min(window.devicePixelRatio||1,2);w=Math.max(2,r.width);h=Math.max(2,r.height);cv.width=Math.round(w*d);cv.height=Math.round(h*d);}
    var cxs=0,cys=0;
    function draw(t){
      cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,w,h);
      cxs+=(tx-cxs)*.08;cys+=(ty-cys)*.08;
      var sz=Math.min(w*.2,h*.5);cx.font='800 '+sz+'px Manrope,Arial,sans-serif';
      var tw=cx.measureText(c.w).width;if(tw>w*.82){sz*=w*.82/tw;cx.font='800 '+sz+'px Manrope,Arial,sans-serif';}
      cx.textAlign='center';cx.textBaseline='middle';
      var gl=cx.createRadialGradient(w/2,h/2,0,w/2,h/2,Math.max(w,h)*.5);gl.addColorStop(0,'rgba(124,92,255,'+(.2+.08*Math.sin(t*.9+i))+')');gl.addColorStop(1,'rgba(124,92,255,0)');cx.fillStyle=gl;cx.fillRect(0,0,w,h);
      var ang=Math.sin(t*.5+i*1.3)*.07+cxs*.09,sk=Math.cos(t*.4+i)*.08+cys*.05;
      var ex=(Math.sin(t*.45+i*1.7)*.8+cxs*1.6),ey=.9+cys*.8,N=22;
      cx.save();cx.translate(w/2,h/2);cx.rotate(ang);cx.transform(1,sk*.25,-.14+sk*.3,1,0,0);
      for(var k=N;k>=1;k--){
        var f=k/N,g=Math.round(26+(1-f)*70);cx.fillStyle='rgb('+g+','+g+','+(g+4)+')';
        cx.fillText(c.w,ex*k*.55,ey*k*.55);
      }
      var gr=cx.createLinearGradient(0,-sz*.5,0,sz*.5);gr.addColorStop(0,'#c5c4cb');gr.addColorStop(.55,'#8b8a91');gr.addColorStop(1,'#66656b');
      cx.fillStyle=gr;cx.fillText(c.w,0,0);
      if(!reduce){
        var p=((t*.22+i*.35)%2.2)-.6,hw=sz*tw/Math.max(sz,1)*.0+tw*1.02,x0=-hw/2+p*hw;
        var sh=cx.createLinearGradient(x0-hw*.16,-sz*.5,x0+hw*.16,sz*.5);
        sh.addColorStop(0,'rgba(255,255,255,0)');sh.addColorStop(.5,'rgba(236,230,255,.85)');sh.addColorStop(1,'rgba(255,255,255,0)');
        cx.fillStyle=sh;cx.fillText(c.w,0,0);
      }
      cx.lineWidth=1;cx.strokeStyle='rgba(205,190,255,.38)';cx.strokeText(c.w,0,0);
      cx.restore();
    }
    addTask(cv,draw,function(){rs();draw(1.3);});
  });
  /* arrows + progress + keyboard */
  var pv=$('#csPrev'),nx=$('#csNext'),bar=$('#csBar'),sec=row.closest('.cases');
  function stp(){var c=row.querySelector('.case');return c?c.getBoundingClientRect().width+16:446;}
  function upd(){var max=row.scrollWidth-row.clientWidth;sec.classList.toggle('static',max<8);
    pv.disabled=row.scrollLeft<4;nx.disabled=row.scrollLeft>=max-4;
    var f=row.clientWidth/row.scrollWidth;bar.style.width=Math.max(12,f*100)+'%';bar.style.left=(max>0?row.scrollLeft/max*(1-f)*100:0)+'%';}
  pv.addEventListener('click',function(){row.scrollBy({left:-stp(),behavior:reduce?'auto':'smooth'});});
  nx.addEventListener('click',function(){row.scrollBy({left:stp(),behavior:reduce?'auto':'smooth'});});
  row.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);
  row.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();nx.click();}else if(e.key==='ArrowLeft'){e.preventDefault();pv.click();}});
  setTimeout(upd,60);
  /* drag to scroll */
  var down=false,sx=0,sl=0,moved=0;
  row.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;moved=0;sx=e.clientX;sl=row.scrollLeft;});
  window.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;moved=Math.max(moved,Math.abs(dx));if(moved>5)row.classList.add('drag');row.scrollLeft=sl-dx;});
  window.addEventListener('pointerup',function(){if(!down)return;down=false;setTimeout(function(){row.classList.remove('drag');},0);});
  row.addEventListener('click',function(e){if(moved>5){e.preventDefault();e.stopPropagation();moved=0;}},true);
})();

/* ================= INDUSTRIES ================= */
function makeViz(cv,ctr){
  var cx=cv.getContext('2d'),w=0,h=0,d=1,X=0,Y=0,R=0;
  function rs(){var r=cv.getBoundingClientRect();d=Math.min(window.devicePixelRatio||1,2);w=Math.max(2,r.width);h=Math.max(2,r.height);cv.width=Math.round(w*d);cv.height=Math.round(h*d);if(ctr){X=w*.5;Y=h*.44;R=Math.min(w,h)*.36;}else{X=w*.68;Y=h*.32;R=Math.min(w,h)*.29;}}
  var G='rgba(155,138,240,';
  function circ(r,a){cx.beginPath();cx.arc(X,Y,r,0,Math.PI*2);cx.strokeStyle=G+a+')';cx.stroke();}
  var V=[
   /* 0 Dental: orbiting ellipses */
   function(t){cx.strokeStyle=G+'.5)';var n=5;for(var i=0;i<n;i++){var a=t*.3+i*(Math.PI*2/n),r=Math.min(w,h)*(.12+.05*i);cx.beginPath();cx.ellipse(X,Y,r*1.4,r*(.5+.3*Math.sin(t*.4+i)),a,0,Math.PI*2);cx.stroke();}},
   /* 1 Salons: clock, sweeping hand, orbiting appointments */
   function(t){circ(R*.92,.45);circ(R*.62,.3);
     for(var i=0;i<60;i++){var a=i/60*Math.PI*2,l=i%5?R*.04:R*.09;cx.beginPath();cx.moveTo(X+Math.cos(a)*R*.92,Y+Math.sin(a)*R*.92);cx.lineTo(X+Math.cos(a)*(R*.92-l),Y+Math.sin(a)*(R*.92-l));cx.strokeStyle=G+(i%5?.25:.6)+')';cx.stroke();}
     cx.save();cx.setLineDash([4,7]);cx.lineDashOffset=-t*14;circ(R*.38,.5);cx.restore();
     var sw=t*.9,g=cx.createConicGradient?cx.createConicGradient(sw-1.1,X,Y):null;
     if(g){g.addColorStop(0,'rgba(155,138,240,0)');g.addColorStop(.17,'rgba(155,138,240,.28)');g.addColorStop(.175,'rgba(155,138,240,0)');cx.fillStyle=g;cx.beginPath();cx.arc(X,Y,R*.92,0,Math.PI*2);cx.fill();}
     cx.beginPath();cx.moveTo(X,Y);cx.lineTo(X+Math.cos(sw)*R*.9,Y+Math.sin(sw)*R*.9);cx.strokeStyle=G+'.9)';cx.lineWidth=1.4;cx.stroke();cx.lineWidth=1;
     [[.62,.6],[.62,2.4],[.38,4.1],[.92,5.2]].forEach(function(p,k){var a=p[1]+t*(.15+k*.04);cx.beginPath();cx.arc(X+Math.cos(a)*R*p[0],Y+Math.sin(a)*R*p[0],3.2,0,Math.PI*2);cx.fillStyle=G+'.95)';cx.fill();});},
   /* 2 Real estate: voice waveform + ripples */
   function(t){for(var k=0;k<3;k++){var q=(t*.22+k/3)%1;circ(R*(.35+.65*q),(.5*(1-q)).toFixed(3));}
     var n=84;cx.lineCap='round';for(var i=0;i<n;i++){var a=i/n*Math.PI*2+t*.12,env=.22+.78*Math.abs(Math.sin(t*2.1+i*.52)*Math.sin(t*.8+i*.17)),r0=R*.4,r1=r0+R*.42*env;cx.beginPath();cx.moveTo(X+Math.cos(a)*r0,Y+Math.sin(a)*r0);cx.lineTo(X+Math.cos(a)*r1,Y+Math.sin(a)*r1);cx.strokeStyle=G+(.35+.55*env).toFixed(2)+')';cx.lineWidth=2;cx.stroke();}cx.lineWidth=1;cx.lineCap='butt';circ(R*.34,.6);},
   /* 3 E-commerce: message packets flowing into a CRM hub */
   function(t){var N=8,pts=[];for(var i=0;i<N;i++){var a=i/N*Math.PI*2+.3+Math.sin(i*2.3)*.18,r=R*(.72+.2*Math.sin(i*1.7));pts.push([X+Math.cos(a)*r,Y+Math.sin(a)*r*.86]);}
     cx.strokeStyle=G+'.22)';for(var i=0;i<N;i++){var p=pts[i],q=pts[(i+1)%N];cx.beginPath();cx.moveTo(p[0],p[1]);cx.lineTo(q[0],q[1]);cx.stroke();}
     for(var i=0;i<N;i++){var p=pts[i];cx.strokeStyle=G+'.4)';cx.beginPath();cx.moveTo(p[0],p[1]);cx.lineTo(X,Y);cx.stroke();
       var u=(t*.35+i*.37)%1,e=u*u*(3-2*u);cx.beginPath();cx.arc(p[0]+(X-p[0])*e,p[1]+(Y-p[1])*e,3,0,Math.PI*2);cx.fillStyle=G+(1-Math.abs(u-.5)*.8).toFixed(2)+')';cx.fill();
       cx.beginPath();cx.arc(p[0],p[1],5,0,Math.PI*2);cx.strokeStyle=G+'.8)';cx.stroke();}
     var pr=R*(.2+.04*Math.sin(t*3));cx.beginPath();cx.arc(X,Y,pr,0,Math.PI*2);cx.fillStyle=G+'.2)';cx.fill();cx.strokeStyle=G+'.9)';cx.stroke();circ(pr*1.7,.25);},
   /* 4 Agencies: rotating hollow-square matrix wave */
   function(t){cx.save();cx.translate(X,Y);cx.rotate(.5+Math.sin(t*.25)*.25);var n=9,P=R*.21,S=P*.55;for(var yy=-4;yy<=4;yy++)for(var xx=-4;xx<=4;xx++){var dd=Math.sqrt(xx*xx+yy*yy),wv=.5+.5*Math.sin(dd*1.1-t*2.2),al=(.16+.84*Math.pow(wv,2))*Math.max(0,1-dd/5.4);
       cx.strokeStyle=G+al.toFixed(3)+')';var sz=S*(.8+.5*wv);cx.strokeRect(xx*P-sz/2,yy*P-sz/2,sz,sz);}
     cx.restore();}
  ];
  function frame(t,cur,prev,k){cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,w,h);var g=cx.createRadialGradient(w*.7,h*.3,0,w*.7,h*.3,w*.7);g.addColorStop(0,'rgba(81,47,216,.45)');g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.fillRect(0,0,w,h);cx.lineWidth=1;
    if(k<1&&prev>=0){cx.globalAlpha=1-k;V[prev](t);}
    cx.globalAlpha=k<1?k:1;V[cur](t);cx.globalAlpha=1;}
  return {rs:rs,frame:frame};
}
function mkInd(sf,DATA,VM){
  if(!$('#indList'+sf))return;
  var list=$('#indList'+sf),T=$('#indT'+sf),P=$('#indP'+sf),TG=$('#indTags'+sf),seed=0,box0=list.closest('.ind'),pn=$('.ind-panel',box0);
  list.innerHTML=DATA.map(function(x,i){return '<li class="'+(i===0?'on':'')+'" tabindex="0" data-i="'+i+'"><span class="sq"></span>'+x.t+'</li>';}).join('');
  var lis=$$('li',list);
  var cur=0,prev=-1,swT=null;
  function pick(i){lis.forEach(function(l,k){l.classList.toggle('on',k===i);});var x=DATA[i];T.textContent=x.t;P.textContent=x.p;var SB=$('#indSub'+sf);if(SB){SB.textContent=x.sub||'';SB.hidden=!x.sub;}
    pn.classList.remove('sw');void pn.offsetWidth;pn.classList.add('sw');
    var ar='<svg viewBox="0 0 14 14" fill="none"><path d="M3 11L11 3M5 3h6v6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var go=x.url?'<a class="go" href="'+x.url+'" target="_blank" rel="noopener" title="'+x.lab+'" aria-label="'+x.lab+'">'+ar+'</a>':'<span class="soon-tag">Coming soon</span>';
    TG.innerHTML=x.tags.map(function(y){return '<span>'+y+'</span>';}).join('')+go;
    if(i!==cur){prev=cur;cur=i;swT=null;}}
  lis.forEach(function(l,i){['mouseenter','focus','click'].forEach(function(ev){l.addEventListener(ev,function(){pick(i);});});});
  pick(0);
  (function(){var hov=false,seen=false,hold=0,box=box0;
    box.addEventListener('mouseenter',function(){hov=true;});box.addEventListener('mouseleave',function(){hov=false;hold=Date.now()+2500;});
    box.addEventListener('focusin',function(){hov=true;});box.addEventListener('focusout',function(){hov=false;});
    box.addEventListener('touchstart',function(){hold=Date.now()+9000;},{passive:true});
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){seen=es[0].isIntersecting;},{threshold:.25}).observe(box);else seen=true;
    if(!reduce)setInterval(function(){if(!seen||hov||document.hidden||Date.now()<hold)return;pick((cur+1)%lis.length);},3600);})();
  var cv=$('#indCanvas'+sf),vz=makeViz(cv);
  function draw(t){if(swT===null)swT=t;var k=Math.min(1,(t-swT)/.55);vz.frame(t,VM[cur],prev>=0?VM[prev]:-1,k);}
  addTask(cv,draw,function(){vz.rs();draw(1);});
}
mkInd('',PRODUCTS.map(function(p){return {t:p.t,sub:p.sub,p:p.d,tags:p.tags,url:p.url,href:'/products/',lab:p.url?p.link:'See the product'};}),[0,3,1,2]);
mkInd('P',PRODUCTS.map(function(p){return {t:p.t,sub:p.sub,p:p.d,tags:p.tags,url:p.url,href:'/contact/',lab:p.url?p.link:'Request a demo'};}),[0,3,1,2]);

/* ================= CONTACT VISUAL ================= */
(function(){var cv=$('#ccViz');if(cv)makeEarthC(cv);})();

document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-scroll]');if(!a)return;e.preventDefault();var k=a.getAttribute('data-scroll');if(k==='top'){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});return;}var t=document.getElementById(k);if(t)t.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});});
/* ================= NAV DROPDOWN ================= */
(function(){
  var dd=$('#dd'),m=$('#ddm');if(!dd||!m)return;
  var list=SERVICES.filter(function(x){return x.id!=='consult';});
  m.innerHTML=list.map(function(x){return '<a role="menuitem" href="'+U(x.slug)+'" data-r="'+x.slug+'"><span class="di">'+IC[x.id]+'</span><span class="dt"><b>'+x.t+'</b><small>'+x.s+'</small></span></a>';}).join('');
  dd.addEventListener('mouseleave',function(){dd.classList.remove('shut');});
  dd.addEventListener('mouseenter',function(){if(dd.classList.contains('shut')&&!dd.__just)dd.classList.remove('shut');});
  m.addEventListener('click',function(e){if(e.target.closest('a')){dd.classList.add('shut');dd.__just=1;setTimeout(function(){dd.__just=0;},400);if(document.activeElement)document.activeElement.blur();}});
  
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){dd.classList.add('shut');if(document.activeElement&&dd.contains(document.activeElement))document.activeElement.blur();}});
  dd.addEventListener('focusin',function(){dd.classList.remove('shut');});
  var sh=$('#sheetSvc');if(sh)sh.innerHTML=list.map(function(x){return '<a class="sub" href="'+U(x.slug)+'" data-r="'+x.slug+'">'+x.t+'</a>';}).join('');
})();

/* ================= BLOG FILTER ================= */
(function(){
  var cats=['All'].concat(POSTS.map(function(p){return p.c;}).filter(function(c,i,a){return a.indexOf(c)===i;}));
  var f=$('#filters');if(!f)return;f.innerHTML=cats.map(function(c,i){return '<button type="button" role="tab" aria-selected="'+(i===0)+'" class="'+(i===0?'on':'')+'" data-c="'+c+'">'+c+'</button>';}).join('');
  f.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var c=b.getAttribute('data-c');
    $$('button',f).forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',String(on));});
    layout(c);
    setTimeout(resizeAll,20);});
  function spans(n){if(n<=0)return[];if(n===1)return[6];var r=n%3,base=n-(r===1?4:r===2?2:0),o=[];for(var k=0;k<base;k++)o.push(2);if(r===1)o.push(3,3,3,3);if(r===2)o.push(3,3);return o;}
  function layout(c){var vis=$$('#bAll .post').filter(function(p){var show=c==='All'||p.getAttribute('data-c')===c;p.classList.toggle('hidden',!show);return show;});
    var sp=c==='All'&&vis.length>3?[6].concat(spans(vis.length-1)):spans(vis.length);
    vis.forEach(function(p,k){p.classList.toggle('s6',sp[k]===6);p.classList.toggle('s3',sp[k]===3);});
    var cnt=$('#bCount');if(cnt)cnt.textContent=vis.length+(vis.length===1?' article':' articles');}
  layout('All');
})();

/* ================= FORMS ================= */
$$('[data-form]').forEach(function(form){
  var st=$('.status',form)||document.createElement('div');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var g=function(n){var el=form.elements[n];return el?el.value.trim():'';};
    $$('.field',form).forEach(function(f){f.classList.remove('err');});
    st.className='status';
    if(!g('name')){form.elements.name.parentNode.classList.add('err');form.elements.name.focus();st.className='status bad';st.textContent='Please add your name.';return;}
    if(!g('email')){form.elements.email.parentNode.classList.add('err');form.elements.email.focus();st.className='status bad';st.textContent='Please add your email so we can reply.';return;}
    if(!/^\S+@\S+\.\S+$/.test(g('email'))){form.elements.email.parentNode.classList.add('err');form.elements.email.focus();st.className='status bad';st.textContent='That email address looks incomplete.';return;}
    if(form.elements.budget){var bsel=form.querySelector('input[name=budget]:checked');if(!bsel){var bud=form.querySelector('.bud');bud.scrollIntoView({block:'center',behavior:'smooth'});st.className='status bad';st.textContent='Please choose a budget so we can scope your quote.';return;}if(bsel.value==='Custom amount'&&!/\d/.test(g('budget_custom'))){form.elements.budget_custom.focus();st.className='status bad';st.textContent='Please type your budget amount in USD.';return;}}
    if(form.elements.msg&&!g('msg')){form.elements.msg.parentNode.classList.add('err');form.elements.msg.focus();st.className='status bad';st.textContent='Please tell us a little about your project.';return;}
    var num=g('phone'),phone=num?(num.charAt(0)==='+'?num:'+'+g('dial')+' '+num.replace(/^0+/,'')):'';
    var budget=g('budget')==='Custom amount'?'Custom: $'+g('budget_custom').replace(/^\$/,''):g('budget');
    var ep=form.getAttribute('data-endpoint')||'';
    var payload={name:g('name'),phone:phone,email:g('email'),service:g('service'),serviceNote:g('svcnote'),budget:budget,message:g('msg'),sms_transactional_consent:!!(form.elements.sms_tx&&form.elements.sms_tx.checked),sms_marketing_consent:!!(form.elements.sms_mkt&&form.elements.sms_mkt.checked),page:location.pathname};
    var sb=$('button[type=submit]',form);if(sb)sb.disabled=true;
    st.className='status';st.textContent='Sending...';
    fetch(ep,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
      .then(function(r){if(!r.ok)throw new Error('bad status');st.className='status ok';st.textContent='Thank you. We received your request and will reply soon.';form.reset();})
      .catch(function(){st.className='status bad';st.textContent='Sorry, we could not send your request. Please try again in a moment, or message us on WhatsApp.';})
      .then(function(){if(sb)sb.disabled=false;});
  });
});


/* ================= REMODELER PAGE: lead form, booking buttons, sticky bar ================= */
var BOOKING_URL=''; /* paste the Calendly / GoHighLevel link here. While it is empty, every booking button scrolls to the form. */
(function(){
  if(/^https:\/\//.test(BOOKING_URL))$$('[data-booking]').forEach(function(a){a.href=BOOKING_URL;a.target='_blank';a.rel='noopener';});
  var lf=document.getElementById('ccFormL');
  if(lf){
    initCC(lf,'L','US');
    var st=$('.status',lf);
    lf.addEventListener('submit',function(e){
      e.preventDefault();
      var g=function(n){var el=lf.elements[n];return el?el.value.trim():'';};
      $$('.field',lf).forEach(function(f){f.classList.remove('err');});
      function bad(n,msg){var el=lf.elements[n];if(el){var f=el.closest?el.closest('.field'):null;if(f)f.classList.add('err');el.focus();}st.className='status bad';st.textContent=msg;}
      if(!g('name'))return bad('name','Please add your name.');
      if(!g('business'))return bad('business','Please add your business name.');
      if(g('phone').replace(/\D/g,'').length<6)return bad('phone','Please add a mobile number we can reach.');
      if(!g('email'))return bad('email','Please add your email.');
      if(!/^\S+@\S+\.\S+$/.test(g('email')))return bad('email','That email address looks incomplete.');
      if(!g('city'))return bad('city','Please tell us which city you serve.');
      var num=g('phone'),phone=num.charAt(0)==='+'?num:'+'+g('dial')+' '+num.replace(/^0+/,'');
      var tx=lf.elements.sms_tx,mk=lf.elements.sms_mkt;
      function lab(c){return c&&c.checked?(c.closest('label')?c.closest('label').textContent.replace(/\s+/g,' ').trim():''):'';}
      var payload={form:'remodeler-lead',name:g('name'),business:g('business'),phone:phone,email:g('email'),city:g('city'),capacity:g('capacity'),
        sms_transactional_consent:!!(tx&&tx.checked),sms_transactional_consent_text:lab(tx),sms_marketing_consent:!!(mk&&mk.checked),sms_marketing_consent_text:lab(mk),
        page:location.pathname,submitted_at:new Date().toISOString()};
      var sb=$('button[type=submit]',lf);if(sb)sb.disabled=true;
      st.className='status';st.textContent='Sending...';
      fetch(lf.getAttribute('data-endpoint')||'',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
        .then(function(r){if(!r.ok)throw new Error('bad status');st.className='status ok';st.textContent='Thank you. We received your details and will contact you shortly to confirm your call.';lf.reset();})
        .catch(function(){st.className='status bad';st.textContent='Sorry, we could not send your request. Please try again in a moment.';})
        .then(function(){if(sb)sb.disabled=false;});
    });
  }
  var sk=document.getElementById('rmSticky'),fs=document.getElementById('lead-form');
  if(sk&&fs&&'IntersectionObserver' in window){new IntersectionObserver(function(en){sk.classList.toggle('off',en[0].isIntersecting);},{threshold:.2}).observe(fs);}
})();


/* contact placeholders: fill CONTACT.email / CONTACT.phone above and every [data-contact] placeholder becomes a real link */
$$('[data-contact]').forEach(function(el){var k=el.getAttribute('data-contact'),v=CONTACT[k];if(!v)return;var a=document.createElement('a');a.className='g';a.href=k==='email'?'mailto:'+v:'tel:'+v.replace(/[^\d+]/g,'');a.textContent=v;el.parentNode.replaceChild(a,el);});
/* WhatsApp quick buttons */
(function(){var n=(CONTACT.whatsapp||'').replace(/\D/g,'');if(!n)return;
  document.querySelectorAll('[data-wa]').forEach(function(a){a.href='https://wa.me/'+n+'?text='+encodeURIComponent(a.getAttribute('data-wa-text')||'');a.hidden=false;});})();
/* ================= CONTACT PAGE ================= */
(function(){
  var d=$('#ccDirect');
  if(d){var h='';
    if(CONTACT.whatsapp)h+='<a href="https://wa.me/'+CONTACT.whatsapp.replace(/\D/g,'')+'" target="_blank" rel="noopener">WhatsApp</a>';
    if(h){d.innerHTML=h;d.hidden=false;var dh=$('#ccDirectH');if(dh){dh.innerHTML=h;dh.hidden=false;}}
  }
  var items=$$('.faq-i');
  items.forEach(function(it){var b=$('.faq-q',it);b.addEventListener('click',function(){
    var open=it.classList.contains('open');
    items.forEach(function(o){o.classList.remove('open');$('.faq-q',o).setAttribute('aria-expanded','false');});
    if(!open){it.classList.add('open');b.setAttribute('aria-expanded','true');}
  });});
  function toForm(e,pick){
    e.preventDefault();
    var f=$('#ccForm');if(!f)return;
    if(pick){var r=f.querySelector('input[name=budget][value="Custom amount"]');if(r){r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}));}}
    window.scrollTo({top:0,behavior:'smooth'});
    setTimeout(function(){var n=f.elements.name;if(n)n.focus({preventScroll:true});},450);
  }
  var q=$('#askQuote'),a=$('#faqAsk'),t=$('#toForm'),ct=$('#ctaTop');
  if(ct)ct.addEventListener('click',function(e){toForm(e,false);});
  if(q)q.addEventListener('click',function(e){toForm(e,true);});
  if(a)a.addEventListener('click',function(e){toForm(e,false);});
  if(t)t.addEventListener('click',function(e){toForm(e,false);});
})();

route(true);
})();
