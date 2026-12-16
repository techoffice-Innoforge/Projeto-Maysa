const nav=document.querySelector('nav');
document.querySelector('.menu-toggle')?.addEventListener('click',e=>{const open=nav.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',String(open));e.currentTarget.textContent=open?'Fechar':'Menu';});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');const b=document.querySelector('.menu-toggle');b.setAttribute('aria-expanded','false');b.textContent='Menu';}));
const tabs=[...document.querySelectorAll('[role=tab]')];
function activate(tab){tabs.forEach(t=>{const selected=t===tab;t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!selected;});}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>activate(tab));tab.addEventListener('keydown',e=>{let j;if(e.key==='ArrowRight')j=(i+1)%tabs.length;if(e.key==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;if(e.key==='Home')j=0;if(e.key==='End')j=tabs.length-1;if(j!==undefined){e.preventDefault();activate(tabs[j]);tabs[j].focus();}});});
document.querySelectorAll('[data-service-tab]').forEach(link => {
  link.addEventListener('click', event => {
    const tab = document.getElementById(link.hash.slice(1));
    if (!tab) return;
    event.preventDefault();
    activate(tab);
    tab.focus({ preventScroll: true });
    tab.scrollIntoView({ block: 'center' });
  });
});
const dialog=document.getElementById('contact-dialog');
const messages={consultoria:'Olá, Maysa! Conheci seu trabalho pelo site Finanças de Pais para Filhos e gostaria de saber mais sobre seus serviços de consultoria financeira.',mentoria:'Olá, Maysa! Gostaria de conhecer a mentoria financeira pessoal e familiar.',palestra:'Olá, Maysa! Gostaria de solicitar uma proposta de palestra ou treinamento para minha organização.',escola:'Olá, Maysa! Gostaria de conversar sobre educação financeira para a nossa escola.',livro:'Olá, Maysa! Gostaria de saber sobre exemplares do livro Há Luz no Fim das Contas.',geral:'Olá, Maysa! Conheci o Finanças de Pais para Filhos e gostaria de conversar.'};
document.querySelectorAll('[data-contact]').forEach(button=>button.addEventListener('click',()=>{const message=messages[button.dataset.contact]||messages.geral;document.getElementById('contact-message').textContent=message;document.getElementById('whatsapp-link').href='https://wa.me/5585988221375?text='+encodeURIComponent(message);dialog.showModal();}));
document.querySelector('.dialog-close')?.addEventListener('click',()=>dialog.close());
dialog?.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});

// Keep the initial viewport static and introduce later content once, on entry.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const entrances = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entrances.unobserve(entry.target);
      entry.target.classList.add('scroll-entry');
    }
  });
  const targets = document.querySelectorAll('main h2, main figure, .book-author img, .book-themes article, .purchase-card');
  for (const target of targets) {
    if (target.getBoundingClientRect().top >= window.innerHeight) entrances.observe(target);
  }
}
