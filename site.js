/* ===== EDIT HERE: contact details ===== */
var CONTACT={email:"zyanshykh46@gmail.com",linkedin:"https://www.linkedin.com/in/m-zayyan-sheikh-a19850266/",github:"https://github.com/zyanshykh",x:"https://x.com/ShykhZyan57112",youtube:"https://www.youtube.com/@Zyanshykh"};
/* ===== EDIT HERE: add a project by copying one object =====
   live = live site link ("" if none), code = GitHub link ("" if private) */
var PROJECTS=[
{name:"First Impression",type:"Online store",tags:"Next.js, TypeScript, Tailwind CSS, Motion",text:"Storefront for ladies' burkhas, abayas and hijabs. Customers pick a product and place the order on WhatsApp.",live:"https://first-impression-chi.vercel.app",code:"https://github.com/zyanshykh/first-impression"},
{name:"Stationer&Co.",type:"Online store",tags:"React, Vercel",text:"E-commerce site for a Karachi stationery brand, with a product catalogue and a branded look.",live:"https://stationerwebapp.vercel.app",code:""},
{name:"Food delivery interface",type:"Web app",tags:"Practice build modelled on Foodpanda",text:"Ordering interface for browsing food, built to practise the layouts a restaurant or delivery business needs.",live:"https://foodpanda-clone-boilerplate.vercel.app/",code:""},
{name:"Static resume site",type:"Website",tags:"HTML, CSS, TypeScript",text:"My first resume website, with a clean structure and responsive layout.",live:"https://milestone-1-sigma-sable.vercel.app",code:"https://github.com/zyanshykh/Milestone-1"},
{name:"AI Dashboard",type:"Web app",tags:"Next.js, TypeScript, Tailwind CSS, Vercel AI SDK",text:"Chat dashboard with user accounts, saved conversations and streaming AI replies. The code is private.",live:"",code:""},
{name:"Multi-Agent AI Handbook",type:"Documentation",tags:"Docusaurus, Mermaid",text:"Documentation site for learning multi-agent AI systems, with diagrams that show how the agents connect.",live:"",code:"https://github.com/zyanshykh/book"},
{name:"July Tracker",type:"Website",tags:"HTML, CSS, JavaScript",text:"A small tracker built with plain web technologies.",live:"",code:"https://github.com/zyanshykh/july-tracker"}
];
(function(){
var root=document.documentElement;
try{var t=localStorage.getItem('theme');if(t)root.setAttribute('data-theme',t)}catch(e){}
var tb=document.getElementById('theme');
if(tb)tb.addEventListener('click',function(){var c=root.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');var n=c==='dark'?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}});
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function card(p){return '<article class="card proj" data-live="'+(p.live?1:0)+'"><h3>'+esc(p.name)+(p.live?'<span class="badge">Live</span>':'')+'</h3><p class="tags">'+esc(p.type)+' · '+esc(p.tags)+'</p><p>'+esc(p.text)+'</p><div class="links">'+(p.live?'<a href="'+esc(p.live)+'" target="_blank" rel="noopener">Open live site</a>':'')+(p.code?'<a href="'+esc(p.code)+'" target="_blank" rel="noopener">View code</a>':'')+'</div></article>'}
var all=document.getElementById('all-projects'),feat=document.getElementById('featured-projects');
if(all){var render=function(f){all.innerHTML=PROJECTS.filter(function(p){return f!=='live'||p.live}).map(card).join('')};render('all');
document.querySelectorAll('.filters button').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.filters button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});render(b.dataset.f)})})}
if(feat)feat.innerHTML=PROJECTS.slice(0,3).map(card).join('');
var n=document.getElementById('live-count');if(n)n.textContent=PROJECTS.filter(function(p){return p.live}).length;
var n2=document.getElementById('proj-count');if(n2)n2.textContent=PROJECTS.length;
document.querySelectorAll('[data-email]').forEach(function(a){a.href='mailto:'+CONTACT.email;a.textContent=CONTACT.email});
document.querySelectorAll('[data-social]').forEach(function(a){a.href=CONTACT[a.dataset.social]});
var items=document.querySelectorAll('input[name=item]');items.forEach(function(i){i.addEventListener('change',function(){document.getElementById('msg').textContent='Assalam o Alaikum! I want to order the '+i.value+' (Rs '+i.dataset.price+').'})});
var f=document.getElementById('contact-form');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);var body='Name: '+d.get('name')+'\nProject type: '+d.get('type')+'\n\n'+d.get('message');location.href='mailto:'+CONTACT.email+'?subject='+encodeURIComponent('Website enquiry from '+d.get('name'))+'&body='+encodeURIComponent(body)});
})();
