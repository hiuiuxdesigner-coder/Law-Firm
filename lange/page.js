const menuButton=document.querySelector('.nav-toggle');
const navigation=document.querySelector('.main-nav');
menuButton?.addEventListener('click',()=>{
  const open=menuButton.getAttribute('aria-expanded')==='true';
  menuButton.setAttribute('aria-expanded',String(!open));
  menuButton.setAttribute('aria-label',open?'Open navigation':'Close navigation');
  navigation?.classList.toggle('open',!open);
});
navigation?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  navigation.classList.remove('open');
  menuButton?.setAttribute('aria-expanded','false');
  menuButton?.setAttribute('aria-label','Open navigation');
}));

const revealTargets=document.querySelectorAll('.welcome-copy,.welcome-photo,.practice-intro,.practice-card,.center-heading,.results-story,.case-card,.testimonial-card,.lawyer-row,.faq-list,.tim-profile,.articles-heading,.article-card,.article-image,.contact-inner>* , .footer-column');
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}
  }),{threshold:.12,rootMargin:'0px 0px -36px 0px'});
  revealTargets.forEach(item=>{item.classList.add('reveal');observer.observe(item)});
}else revealTargets.forEach(item=>item.classList.add('visible'));

document.querySelector('.case-form')?.addEventListener('submit',event=>{
  event.preventDefault();
  const note=event.currentTarget.querySelector('.form-note');
  if(note)note.textContent='This is a portfolio preview: your information was not sent. Please call (502) 583-8373 to reach the firm.';
});

document.querySelectorAll('.slider-arrows button').forEach(button=>button.addEventListener('click',()=>{
  const card=button.closest('.case-card');
  card?.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(-5px)',opacity:.72},{transform:'translateY(0)',opacity:1}],{duration:360,easing:'ease-out'});
}));
