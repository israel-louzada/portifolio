
(function(){
var a=2+Math.floor(Math.random()*8),b=2+Math.floor(Math.random()*8),f=document.getElementById('chk');
document.getElementById('q').textContent='Quanto é '+a+' + '+b+'?';
f.addEventListener('submit',function(e){
e.preventDefault();
if(+document.getElementById('ans').value===a+b){
var m=atob('aXNyYWVsLmxvdXphZGEuZWxldHJvbmljYUBnbWFpbC5jb20=');
var link=document.createElement('a'); link.href='mailto:'+m; link.textContent=m; document.getElementById('mail-box').replaceChildren(link);
}
else{
document.getElementById('msg').textContent='Resposta incorreta. Tente de novo.';
}
});
})();
(function(){
var a=2+Math.floor(Math.random()*8),b=2+Math.floor(Math.random()*8),f=document.getElementById('phone-chk');
document.getElementById('phone-q').textContent='Quanto é '+a+' + '+b+'?';
f.addEventListener('submit',function(e){
e.preventDefault();
if(+document.getElementById('phone-ans').value===a+b){
var n=atob('NTUzMTk5Nzc0OTAwNg=='),p=atob('KDMxKSA5OTc3NC05MDA2');
var link=document.createElement('a'); link.href='https://wa.me/'+n+'?text=Ol%C3%A1!%20Conheci%20seu%20trabalho%20pelo%20portf%C3%B3lio%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20desenvolvimento%20de%20um%20site%20personalizado%20para%20meu%20neg%C3%B3cio.'; link.target='_blank'; link.rel='noopener noreferrer'; link.textContent=p; var note=document.createElement('p'); note.className='muted'; note.textContent='Mensagens pelo WhatsApp a qualquer horário. Ligações telefônicas somente fora do horário comercial.'; document.getElementById('phone-box').replaceChildren(link,note);
}else{
document.getElementById('phone-msg').textContent='Resposta incorreta. Tente de novo.';
}
});
})();


(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.web-case, .service-web-card, .cols > div, #sobre .wrap');
  if (reduce || !('IntersectionObserver' in window)) return;
  items.forEach(function(item){ item.classList.add('reveal'); });
  var observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:0.04, rootMargin:'0px 0px -35px 0px'});
  items.forEach(function(item){ observer.observe(item); });
})();
