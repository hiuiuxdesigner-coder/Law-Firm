const toggle=document.querySelector('.menu-toggle');
if(toggle){
  const nav=document.querySelector('.site-header nav');
  toggle.setAttribute('aria-expanded','false');
  toggle.addEventListener('click',()=>{
    const open=toggle.getAttribute('aria-expanded')==='true';
    toggle.setAttribute('aria-expanded',String(!open));
    nav.style.cssText=open?'':'display:flex;position:absolute;top:100%;left:0;right:0;background:#0b1b2b;padding:20px 24px;flex-direction:column;z-index:20';
  });
  nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{toggle.setAttribute('aria-expanded','false');nav.style.cssText=''}));
}
const targets=document.querySelectorAll('main section,.practice-grid article,.service-grid a,.result-card,.contact-band');
targets.forEach(el=>el.classList.add('reveal'));
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.13,rootMargin:'0px 0px -32px 0px'});
 targets.forEach(el=>observer.observe(el));
}else targets.forEach(el=>el.classList.add('is-visible'));
