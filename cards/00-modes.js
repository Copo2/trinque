// Trinque — modes et utilitaire d'ajout de cartes. Chargé en premier.
window.MODES = [
  { id: 'apero',   name: 'Apéro',       desc: 'Pour chauffer la salle, gentil et rigolo.' },
  { id: 'soiree',  name: 'Soirée',      desc: 'Le classique : défis, votes, règles qui durent.' },
  { id: 'chaos',   name: 'Chaos',       desc: 'Débile, bruyant, imprévisible.' },
  { id: 'confess', name: 'Confessions', desc: 'Vérités et « je n\'ai jamais » qui piquent.' },
  { id: 'couple',  name: 'Couple',      desc: 'À deux : complicité, révélations et défis tendres ou pimentés.' },
  { id: 'hot',     name: 'Hot',         desc: 'Coquin, entre adultes consentants. On peut toujours boire à la place.' },
  { id: 'hard',    name: 'Hard',        desc: 'Gages qui piquent, téléphones déverrouillés, zéro filtre.' }
];
window.DECK = {};
window.addCards = function (m, o) {
  const d = DECK[m] || (DECK[m] = {});
  for (const k in o) d[k] = (d[k] || []).concat(o[k]);
};
