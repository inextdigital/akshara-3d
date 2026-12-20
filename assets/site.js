const CONFIG={phone:'+919573694695',whatsapp:'919493694695',location:'Hyderabad, Telangana',brand:'Akshara Interiors'};
const phone=CONFIG.phone.replace(/\D/g,'');const wa=CONFIG.whatsapp.replace(/\D/g,'');
function contactAction(kind,message='Hello Akshara Interiors, I would like to enquire about interior design services.') {const number=kind==='wa'?wa:phone;if(!number){alert('Contact number is being configured. Please add your verified business number in assets/site.js.');return;}window.open(kind==='wa'?`https://wa.me/${number}?text=${encodeURIComponent(message)}`:`tel:+${number}`,kind==='wa'?'_blank':'_self','noopener');}
document.querySelectorAll('[data-contact]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();contactAction(el.dataset.contact)}));
const menu=document.querySelector('.menu-toggle');menu?.addEventListener('click',()=>{const nav=document.querySelector('nav');const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
const form=document.querySelector('#enquiry-form');form?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const msg=`Hello Akshara Interiors, I would like a consultation.\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nProperty: ${d.get('property')}\nRequirement: ${d.get('message')}`;contactAction('wa',msg)});

// Stage 2: progressive enhancement; preserves all Stage 1 navigation/contact behavior.
const header=document.querySelector('.site-header');
const updateHeader=()=>header?.classList.toggle('is-scrolled',window.scrollY>20);
window.addEventListener('scroll',updateHeader,{passive:true});updateHeader();
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target)}})},{threshold:.08,rootMargin:'0px 0px -25px 0px'});
 document.querySelectorAll('.section .section-head,.section .split,.section .card,.section .project,.page-hero .container').forEach(el=>{el.classList.add('reveal-ready');observer.observe(el)});
}
menu?.addEventListener('click',()=>{menu.textContent=menu.getAttribute('aria-expanded')==='true'?'×':'☰'});
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>{document.querySelector('nav')?.classList.remove('open');menu?.setAttribute('aria-expanded','false');if(menu)menu.textContent='☰'}));
