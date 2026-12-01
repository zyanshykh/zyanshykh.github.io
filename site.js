/* To add a project: copy one <article class="card proj"> block in projects.html and edit it. */
(function(){
var root=document.documentElement;
try{var t=localStorage.getItem('theme');if(t)root.setAttribute('data-theme',t)}catch(e){}
var tb=document.getElementById('theme');
if(tb)tb.addEventListener('click',function(){var c=root.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');var n=c==='dark'?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}});
var bar=document.getElementById('filters');
if(bar)bar.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){bar.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});document.querySelectorAll('#all-projects .proj').forEach(function(c){c.hidden=b.dataset.f!=='All'&&c.dataset.type!==b.dataset.f})})});
document.querySelectorAll('input[name=item]').forEach(function(i){i.addEventListener('change',function(){document.getElementById('msg').textContent='Assalam o Alaikum! I want to order the '+i.value+' (Rs '+i.dataset.price+').'})});
var f=document.getElementById('contact-form');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);var body='Name: '+d.get('name')+'\nProject type: '+d.get('type')+'\n\n'+d.get('message');location.href='mailto:'+f.dataset.email+'?subject='+encodeURIComponent('Website enquiry from '+d.get('name'))+'&body='+encodeURIComponent(body)});
})();
