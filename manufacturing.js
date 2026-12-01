'use strict';

const processCards = [...document.querySelectorAll('.manufacturing-card')];
const processPanels = new Map(processCards.map(card => [
  card.hash,
  document.getElementById(card.hash.slice(1))
]));

function showProcess(hash) {
  if (!processPanels.has(hash)) return;

  for (const [id, panel] of processPanels) {
    panel.hidden = id !== hash;
  }

  for (const card of processCards) {
    if (card.hash === hash) {
      card.setAttribute('aria-current', 'true');
    } else {
      card.removeAttribute('aria-current');
    }
  }
}

for (const card of processCards) {
  const select = () => showProcess(card.hash);
  card.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') select();
  });
  card.addEventListener('focus', select);
  card.addEventListener('click', select);
}

function followProcessLink() {
  if (location.hash === '#mandu') {
    document.getElementById('mandu').open = true;
    return;
  }
  showProcess(location.hash);
}

showProcess('#kalguksu');
followProcessLink();
window.addEventListener('hashchange', followProcessLink);
