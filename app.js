'use strict';

const toggle = document.querySelector('#navToggle');
const menu = document.querySelector('#navMenu');
function showMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.addEventListener('click', () => showMenu(!menu.classList.contains('open')));
document.addEventListener('click', e => {
  if (!toggle.contains(e.target)) showMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    showMenu(false);
    toggle.focus();
  }
});
document.documentElement.classList.add('js');

const count = document.querySelector('#seats');
if (count) {
  const plans = document.querySelectorAll('#abonnement .price');
  const update = () => {
    const n = count.valueAsNumber;
    const index = !count.validity.valid || !n ? -1 : n <= 5 ? 0 : n <= 15 ? 1 : 2;
    plans.forEach((plan, i) => plan.classList.toggle('matched', i === index));
    const label = document.querySelector('#match');
    label.textContent = index < 0 ? 'Indiquez un nombre entier entre 1 et 99 999.' :
      'Premier forfait couvrant ce nombre de postes · ' +
      plans[index].querySelector('h3').textContent + ' · ' +
      plans[index].querySelector('strong').textContent + ' / mois';
  };
  count.closest('.chooser').hidden = false;
  count.addEventListener('input', update);
  update();
}

const form = document.querySelector('#contactForm');
if (form) {
  const en = document.documentElement.lang === 'en';
  const offer = new URLSearchParams(location.search).get('offre');
  const subject = form.elements.subject;
  if (offer && !subject.value && [...subject.options].some(o => o.value === offer)) {
    subject.value = offer;
  }
  const hints = {
    microsoft: 'Combien de personnes utilisent Microsoft 365 ? Précisez les applications à installer, le domaine de messagerie et la date souhaitée.',
    eset: 'Nombre de postes et de serveurs, systèmes utilisés, première installation ou date de renouvellement. Gardez votre clé confidentielle.',
    distance: 'Indiquez le logiciel, le message d’erreur et un créneau où vous êtes disponible.',
    site: 'Précisez le quartier à Ouagadougou, les appareils concernés et la panne constatée.',
    progicheck: 'Indiquez votre secteur, la taille de votre équipe et la décision à préparer.',
    forfait: 'Précisez le nombre de postes, les horaires de votre équipe et les difficultés les plus fréquentes.'
  };
  const message = form.elements.message;
  const refreshHint = () => {
    const choice = subject.value;
    message.placeholder = en ? 'Which service is affected? How many people need help?' :
      choice.startsWith('progicheck') ? hints.progicheck :
      ['essentiel','standard','premium'].includes(choice) ? hints.forfait :
      hints[choice] || 'Décrivez votre besoin et le délai souhaité.';
  };
  subject.addEventListener('change', refreshHint);
  refreshHint();
  const status = form.querySelector('[role=status]');
  const send = form.querySelector('button');
  form.addEventListener('input', () => { if (!send.disabled) status.textContent = ''; });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (send.disabled) return;
    for (const field of [form.elements.name, form.elements.message]) {
      if (!field.value.trim()) {
        status.textContent = en ? 'Please fill out this field.' : 'Merci de compléter ce champ.';
        field.focus();
        return;
      }
    }
    send.disabled = true;
    status.textContent = en ? 'Sending…' : 'Envoi en cours…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    const data = new FormData(form);
    data.set('subject', subject.selectedOptions[0].textContent);
    try {
      const response = await fetch(form.action, {
        method: 'POST', headers: {Accept:'application/json'}, body: data, signal: controller.signal
      });
      if (!response.ok) throw new Error('Request failed');
      form.reset();
      refreshHint();
      status.textContent = en ? 'Thank you. Your request was sent.' : 'Merci, votre demande a été envoyée.';
    } catch {
      status.textContent = en ? 'Delivery could not be confirmed. Email center@progressthings.com.' :
        'Envoi non confirmé. Vous pouvez nous écrire à center@progressthings.com.';
    } finally {
      clearTimeout(timeout);
      send.disabled = false;
    }
  });
}
