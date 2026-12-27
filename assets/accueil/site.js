const burger = document.querySelector('.menu'), topbar = document.querySelector('.nav');
function toggleMenu(show) {
  topbar.classList.toggle('open',show);
  burger.setAttribute('aria-expanded',String(show));
}
burger.addEventListener('click',()=>toggleMenu(!topbar.classList.contains('open')));
topbar.querySelectorAll('a').forEach(el => el.addEventListener('click',()=>toggleMenu(false)));
document.addEventListener('click',e=>{ if (!topbar.contains(e.target)) toggleMenu(false); });
document.addEventListener('keydown',e=>{if(e.key==='Escape' && topbar.classList.contains('open')) {toggleMenu(false);burger.focus();}});
const intro=document.querySelector('.hero'), sculpture=document.querySelector('.sculpture'), still=matchMedia('(prefers-reduced-motion: reduce)');
let pending=0;
intro.addEventListener('pointermove',ev=>{
  if (ev.pointerType!=='mouse'||still.matches) return;
  if (pending) cancelAnimationFrame(pending);
  pending=requestAnimationFrame(()=>{
    const r=intro.getBoundingClientRect();
    const u=(ev.clientX-r.left)/r.width-.5, v=(ev.clientY-r.top)/r.height-.5;
    sculpture.style.transform='translate3d('+ (u*23)+'px,'+(v*18)+'px,0) rotate('+(u*4)+'deg)';
  });
});
intro.addEventListener('pointerleave',()=>{cancelAnimationFrame(pending);sculpture.style.transform='';});
const $=s=>document.querySelector(s), form=$('#request'), select=$('#project'), current=$('#kind'), choices=$('#choices'), picker=$('.choice button'), viewer=$('#viewer'), frame=$('.frame'), pane=$('.frame iframe'), wide=$('#wide'),narrow=$('#narrow');
function showChoice(show){choices.hidden=!show;picker.setAttribute('aria-expanded',String(show));}
function choose(v){select.value=v;current.textContent=v;showChoice(false)}
picker.addEventListener('click',()=>{showChoice(choices.hidden);if (!choices.hidden)select.focus()});
select.addEventListener('change',()=>{choose(select.value);picker.focus()});
document.querySelectorAll('a[href="#contact"]').forEach(a=>a.addEventListener('click',()=>{
  if(viewer.open)viewer.close();
  choose(a.dataset.type|| (a.classList.contains('question')?'Autre demande':select.value));
}));
function phone(yes){
 frame.classList.toggle('phone',yes);
 wide.setAttribute('aria-pressed',String(!yes));narrow.setAttribute('aria-pressed',String(yes));
}
wide.onclick=()=>phone(false);narrow.onclick=()=>phone(true);
$('#close').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===viewer && (e.clientX<viewer.getBoundingClientRect().left||e.clientX>viewer.getBoundingClientRect().right||e.clientY<viewer.getBoundingClientRect().top||e.clientY>viewer.getBoundingClientRect().bottom))viewer.close()});
viewer.addEventListener('close',()=>pane.removeAttribute('src'));
const names=['Boulangerie des Tilleuls','Salon Inès','Garage du Port'];
document.querySelectorAll('[data-demo]').forEach((btn,i)=>btn.addEventListener('click',()=>{
 phone(false);
 $('#viewer-title').textContent=names[i];
 pane.title=names[i]+' · Démonstration';
 pane.src='assets/accueil/'+btn.dataset.demo;
 viewer.showModal();
 $('#close').focus({preventScroll:true});
}));
const fields=Array.from(form.querySelectorAll('input,textarea'));
fields.forEach(el=>el.addEventListener('input',()=>el.setCustomValidity('')));
form.addEventListener('submit',e=>{
 e.preventDefault();
 for(const el of fields)if(!el.value.trim()){el.setCustomValidity('Merci de remplir ce champ.');el.reportValidity();return;}
 const data=new FormData(form), want=select.value==='Site vitrine'?'J’aimerais recevoir une maquette gratuite pour mon site vitrine.':select.value==='Projet à définir'?'J’aimerais discuter de mon projet avec vous.':'Je vous contacte pour un projet de type « '+select.value+' ».';
 const content='Bonjour,\n\n'+want+'\n\nPrénom : '+data.get('name').trim()+'\nActivité : '+data.get('business').trim()+'\n\n'+data.get('message').trim();
 const body=encodeURIComponent(content);
 location.href='mailto:contact@hakkanodev.fr?subject='+encodeURIComponent('Hakkanodev · '+select.value)+'&body='+body;

});
function syncHeader(){topbar.classList.toggle('on',scrollY>12)}
window.addEventListener('scroll',syncHeader,{passive:true});syncHeader();

document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{const row=Array.from(document.querySelectorAll('#services details')).find(d=>d.querySelector('[data-type]')?.dataset.type===a.dataset.service);if(row){document.querySelectorAll('#services details').forEach(d=>d.open=d===row);}}));

{
 const tour=document.querySelector('#tour');
 const views={
'Caisse et gestion de boutique':[['Tableau de bord','Repérez d’un coup d’œil les impayés, les réparations en cours et le stock faible. Écran redessiné d’après l’application, chiffres fictifs.',true]],
  Shinwa:[['Accueil','Retrouvez votre équipe et reprenez la partie où vous l’avez laissée.',true],['Combat','Choisissez vos compétences et gardez l’attaque ultime pour le bon moment.',true],['Fiche','Découvrez l’histoire de chaque héros et améliorez-le.',true]],
  '32 sur 40':[['Accueil','Suivez votre progression dans les cinq thèmes de l’examen.'],['Correction','Comprenez votre erreur grâce à une explication courte.'],['Examen blanc','Répondez à 40 questions en 45 minutes, comme le jour de l’examen.']],
  Yuki:[['Accueil','Voyez les révisions du jour et votre progression.'],['Leçon','Apprenez un caractère avec sa prononciation et une astuce.'],['Aventure','Avancez sur la carte en révisant.']],
  DevisPilot:[['Devis','Préparez votre devis directement chez le client.'],['Suivi','Repérez les paiements en attente depuis l’accueil.'],['Facture','Reprenez les informations du devis pour éviter une deuxième saisie.']],
  Hakeru:[['Ordinateur','Confiez à un agent le tri des e-mails et la préparation des relances.',true],['Mobile','Relisez les propositions et décidez des envois où que vous soyez.']]
 };
 tour.querySelector('button').onclick=()=>tour.close();
 const contact=tour.querySelector('a');
 contact.onclick=()=>tour.close();
 document.querySelectorAll('.work article').forEach(card=>{
  const name=card.querySelector('h3').textContent;
  const shots=card.querySelector('.shots');
  const images=shots.querySelectorAll('img');
  const open=document.createElement('button');
  open.type='button';
  open.innerHTML='<span>Voir les écrans ↗</span>';
  open.setAttribute('aria-label','Voir les écrans de '+name);
  open.setAttribute('aria-haspopup','dialog');
  shots.append(open);
  open.onclick=()=>{
   tour.querySelector('h3').textContent=name;
   contact.dataset.type=card.querySelector('a').dataset.type;
   const picture=tour.querySelector('img');
   const options=tour.querySelector('.tour-options');
   const buttons=views[name].map(([label,caption,wide],i)=>{
    const button=document.createElement('button');
    button.type='button';
    button.textContent=label;
    button.onclick=()=>{
     picture.src=images[i].src;
     picture.alt=name+' · '+label;
     picture.classList.toggle('wide',Boolean(wide));
     tour.querySelector('p').textContent=caption;
     buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    };
    return button;
   });
   options.replaceChildren(...buttons);
   buttons[0].click();
   tour.showModal();
  };
 });
}
